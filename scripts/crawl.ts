import { calculateScore, type ScoreInput } from '../lib/scoring/index';
import { slugify } from '../lib/utils';
import type { Category, CompatibilityStatus } from '../lib/types';
import { githubGraphql, githubJson, githubText, supabase, upsertHeaders } from './lib/runtime';

type SearchRepository = {
  databaseId: number; name: string; nameWithOwner: string; description: string | null; url: string; stargazerCount: number; forkCount: number;
  issues: { totalCount: number }; createdAt: string; updatedAt: string; pushedAt: string; primaryLanguage: { name: string } | null;
  licenseInfo: { spdxId: string } | null; repositoryTopics: { nodes: Array<{ topic: { name: string } }> }; defaultBranchRef: { name: string } | null;
};

type SearchResult = { search: { repositoryCount: number; pageInfo: { hasNextPage: boolean; endCursor: string | null }; nodes: SearchRepository[] } };
type ExistingRepository = { id: string; pushed_at: string; readme_sha: string | null };
type ExistingPlugin = { id: string; plugin_detected_at: string; compatibility_status: CompatibilityStatus };
type Content = { name: string; type: string; sha: string };

const SEARCH_QUERY = `query PluginRepositories($cursor: String) {
  search(query: "topic:dsh-plugin sort:updated-desc", type: REPOSITORY, first: 50, after: $cursor) {
    repositoryCount pageInfo { hasNextPage endCursor }
    nodes { ... on Repository {
      databaseId name nameWithOwner description url stargazerCount forkCount
      issues(states: OPEN) { totalCount } createdAt updatedAt pushedAt
      primaryLanguage { name } licenseInfo { spdxId }
      repositoryTopics(first: 20) { nodes { topic { name } } }
      defaultBranchRef { name }
    }}
  }
}`;

const categoryKeywords: Record<Category, string[]> = {
  Coding: ['code', 'coding', 'developer', 'review', 'test'], Vision: ['vision', 'image', 'ocr', 'screenshot'], Workflow: ['workflow', 'automation', 'orchestration'],
  Memory: ['memory', 'rag', 'context', 'vector'], Agent: ['agent', 'multi-agent', 'swarm'], Browser: ['browser', 'web', 'playwright'],
  Research: ['research', 'paper', 'scholar', 'citation'], UI: ['ui', 'interface', 'frontend', 'canvas'], Tools: ['tools', 'utility', 'filesystem'],
  Models: ['model', 'inference', 'router', 'provider'], Other: [],
};

function classify(topics: string[], readme: string): Category {
  const text = `${topics.join(' ')} ${readme.slice(0, 12_000)}`.toLowerCase();
  for (const [category, words] of Object.entries(categoryKeywords) as Array<[Category, string[]]>) if (words.some((word) => text.includes(word))) return category;
  return 'Other';
}

function extractInstallCommand(readme: string) {
  return readme.match(/(?:dsh\s+plugin\s+add|npm\s+(?:i|install)|pnpm\s+add|yarn\s+add|pip(?:3)?\s+install)\s+[^\s`]+/i)?.[0] || null;
}

function daysSince(value: string) { return Math.max(0, Math.floor((Date.now() - new Date(value).getTime()) / 86_400_000)); }

async function upsertRepository(repo: SearchRepository, topics: string[], readmeSha: string | null) {
  const [owner] = repo.nameWithOwner.split('/');
  const rows = await supabase<Array<{ id: string }>>('repositories?on_conflict=github_id', {
    method: 'POST', headers: upsertHeaders(), body: JSON.stringify({ github_id: repo.databaseId, owner, name: repo.name, full_name: repo.nameWithOwner, description: repo.description, url: repo.url, stars: repo.stargazerCount, forks: repo.forkCount, open_issues: repo.issues.totalCount, language: repo.primaryLanguage?.name || null, license: repo.licenseInfo?.spdxId || null, topics, default_branch: repo.defaultBranchRef?.name || 'main', readme_sha: readmeSha, created_at: repo.createdAt, updated_at: repo.updatedAt, pushed_at: repo.pushedAt, last_synced_at: new Date().toISOString() }),
  });
  return rows[0].id;
}

async function processRepository(repo: SearchRepository) {
  const topics = repo.repositoryTopics.nodes.map((node) => node.topic.name);
  const existingRepos = await supabase<ExistingRepository[]>(`repositories?github_id=eq.${repo.databaseId}&select=id,pushed_at,readme_sha`);
  const existingRepo = existingRepos[0];
  const encodedName = repo.nameWithOwner.split('/').map(encodeURIComponent).join('/');
  const contents = await githubJson<Content[]>(`repos/${encodedName}/contents`);
  const readmeMeta = contents.find((item) => /^readme(\.|$)/i.test(item.name));
  const repositoryId = await upsertRepository(repo, topics, readmeMeta?.sha || existingRepo?.readme_sha || null);
  const existingPlugins = await supabase<ExistingPlugin[]>(`plugins?repository_id=eq.${repositoryId}&select=id,plugin_detected_at,compatibility_status`);
  const existingPlugin = existingPlugins[0];

  if (existingRepo?.pushed_at === repo.pushedAt && existingPlugin) {
    console.log(`unchanged  ${repo.nameWithOwner}`);
    return;
  }

  const since30d = new Date(Date.now() - 30 * 86_400_000).toISOString();
  const since90d = Date.now() - 90 * 86_400_000;
  const [readme, packageJson, commits, releases, contributors] = await Promise.all([
    githubText(`repos/${encodedName}/readme`),
    contents.some((item) => item.name === 'package.json') ? githubText(`repos/${encodedName}/contents/package.json`) : Promise.resolve(''),
    githubJson<unknown[]>(`repos/${encodedName}/commits?since=${encodeURIComponent(since30d)}&per_page=100`),
    githubJson<Array<{ published_at: string | null }>>(`repos/${encodedName}/releases?per_page=30`),
    githubJson<unknown[]>(`repos/${encodedName}/contributors?per_page=100&anon=1`),
  ]);

  const documentationSections = ['introduction', 'install', 'usage', 'example', 'configuration', 'license'].filter((word) => new RegExp(`(^|\\n)#{1,4}[^\\n]*${word}`, 'i').test(readme)).length;
  const completenessChecks = [contents.some((item) => item.name === 'package.json' || item.name === 'dsh.bundle.patch'), /install/i.test(readme), /example/i.test(readme), contents.some((item) => item.type === 'dir' && /src|lib|runtime/i.test(item.name)), readme.length > 500].filter(Boolean).length;
  const suspiciousScript = /(?:curl|wget)[^\n|]*\|\s*(?:sh|bash)/i.test(readme) || /postinstall["']?\s*:\s*["'][^"']*(?:curl|wget|powershell)/i.test(packageJson);
  const securityChecks = [Boolean(repo.licenseInfo?.spdxId), Boolean(packageJson || /requirements\.txt|pyproject\.toml/i.test(readme)), !suspiciousScript].filter(Boolean).length;
  const input: ScoreInput = { growth7dRate: 0, growth30dRate: 0, daysSinceLastCommit: daysSince(repo.pushedAt), commits30d: commits.length, releases90d: releases.filter((release) => release.published_at && +new Date(release.published_at) >= since90d).length, compatibility: existingPlugin?.compatibility_status || 'unknown', documentationSections, forks: repo.forkCount, contributors: contributors.length, openIssues: repo.issues.totalCount, completenessChecks, securityChecks, pluginAgeDays: daysSince(existingPlugin?.plugin_detected_at || new Date().toISOString()) };
  const score = calculateScore(input);
  const category = classify(topics, readme);
  const pluginDetectedAt = existingPlugin?.plugin_detected_at || new Date().toISOString();

  await supabase('plugins?on_conflict=repository_id', { method: 'POST', headers: upsertHeaders(), body: JSON.stringify({ repository_id: repositoryId, name: repo.name, slug: slugify(repo.nameWithOwner), description: repo.description, category, plugin_detected_at: pluginDetectedAt, install_command: extractInstallCommand(readme), compatibility_status: existingPlugin?.compatibility_status || 'unknown', harness_score: score.harnessScore, momentum_score: score.momentum, documentation_score: Math.round(score.components.documentation), community_score: Math.round(score.components.community), completeness_score: Math.round(score.components.completeness), security_score: Math.round(score.components.security), score_inputs: input, status: 'published' }) });
  console.log(`updated    ${repo.nameWithOwner}  score=${score.harnessScore} momentum=${score.momentum}`);
}

async function main() {
  const maxPages = Number(process.env.CRAWLER_MAX_PAGES || 10);
  let cursor: string | null = null;
  let page = 0;
  let processed = 0;
  do {
    const data: SearchResult = await githubGraphql<SearchResult>(SEARCH_QUERY, { cursor });
    console.log(`page ${page + 1}: ${data.search.nodes.length} of ${data.search.repositoryCount} repositories`);
    for (const repo of data.search.nodes) { await processRepository(repo); processed += 1; }
    cursor = data.search.pageInfo.hasNextPage ? data.search.pageInfo.endCursor : null;
    page += 1;
  } while (cursor && page < maxPages);
  console.log(`crawl complete: ${processed} repositories processed`);
}

main().catch((error) => { console.error(error); process.exitCode = 1; });
