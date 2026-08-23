import { demoPlugins } from '@/lib/data/demo';
import type { PlatformStats, Plugin } from '@/lib/types';
import { slugify } from '@/lib/utils';

type SupabaseRepository = {
  github_id: number; owner: string; name: string; full_name: string; description: string | null; url: string;
  stars: number; forks: number; open_issues: number; language: string | null; license: string | null; topics?: string[];
  created_at: string; updated_at: string; pushed_at: string;
};

type SupabasePlugin = {
  id: string; name: string; slug: string; description: string | null; category: Plugin['category']; plugin_detected_at: string;
  install_command: string | null; compatibility_status: Plugin['compatibilityStatus']; harness_version?: string | null; last_verified_at: string | null;
  harness_score: number; momentum_score: number; growth_7d: number; growth_30d: number; documentation_score: number; community_score: number;
  completeness_score: number; security_score: number; repositories: SupabaseRepository;
  snapshots?: Array<{ captured_at?: string | null; created_at?: string | null; date?: string | null; stars: number }>;
  ai_summaries?: Array<{ summary: string; features: string[]; pros: string[]; cons: string[]; target_users: string }>;
};

type GitHubRepository = {
  id: number;
  name: string;
  full_name: string;
  owner: { login: string };
  html_url: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  language: string | null;
  license: { spdx_id: string } | null;
  topics?: string[];
  created_at: string;
  updated_at: string;
  pushed_at: string;
  archived: boolean;
  fork: boolean;
};

type GitHubSearchResponse = { items: GitHubRepository[] };

const GITHUB_REFRESH_MS = 60 * 60 * 1000;
const excludedRepositories = new Set(['deepseek-ai/deepseek-harness']);
let githubCache: { expiresAt: number; plugins: Plugin[] } | null = null;

const categoryKeywords: Array<[Plugin['category'], string[]]> = [
  ['Vision', ['vision', 'image', 'ocr', 'screenshot', 'multimodal']],
  ['Memory', ['memory', 'rag', 'knowledge', 'context']],
  ['Browser', ['browser', 'web', 'playwright', 'http']],
  ['Research', ['research', 'paper', 'citation', 'scholar']],
  ['Models', ['model', 'provider', 'inference', 'router']],
  ['UI', ['ui', 'interface', 'sidebar', 'theme', 'tui', 'desktop']],
  ['Workflow', ['workflow', 'automation', 'orchestration', 'kanban']],
  ['Agent', ['agent', 'multi-agent', 'subagent', 'swarm']],
  ['Coding', ['code', 'coding', 'developer', 'review', 'git']],
  ['Tools', ['tool', 'utility', 'shell', 'usage', 'cost']],
];

function classifyRepository(repo: GitHubRepository): Plugin['category'] {
  const text = `${repo.name} ${repo.description || ''} ${(repo.topics || []).join(' ')}`.toLowerCase();
  return categoryKeywords.find(([, keywords]) => keywords.some((keyword) => text.includes(keyword)))?.[0] || 'Other';
}

function freshnessScore(pushedAt: string) {
  const days = Math.max(0, (Date.now() - new Date(pushedAt).getTime()) / 86_400_000);
  return Math.max(0, 100 - Math.log2(days + 1) * 14);
}

function mapGitHubRepository(repo: GitHubRepository): Plugin {
  const fresh = freshnessScore(repo.pushed_at);
  const popularity = Math.min(100, Math.log10(repo.stargazers_count + 1) * 23);
  const score = Math.round(Math.min(99, 42 + popularity * .42 + fresh * .28));
  const momentum = Math.round(Math.min(99, fresh * .7 + popularity * .3));
  return {
    id: `github-${repo.id}`,
    githubId: repo.id,
    name: repo.name,
    slug: slugify(repo.full_name),
    fullName: repo.full_name,
    owner: repo.owner.login,
    description: repo.description || 'DeepSeek Harness community repository.',
    category: classifyRepository(repo),
    url: repo.html_url,
    stars: repo.stargazers_count,
    starHistory: [],
    forks: repo.forks_count,
    openIssues: repo.open_issues_count,
    language: repo.language,
    license: repo.license?.spdx_id || null,
    topics: repo.topics || [],
    createdAt: repo.created_at,
    updatedAt: repo.updated_at,
    pushedAt: repo.pushed_at,
    pluginDetectedAt: repo.updated_at,
    installCommand: null,
    compatibilityStatus: 'unknown',
    harnessVersion: null,
    lastVerifiedAt: null,
    harnessScore: score,
    momentumScore: momentum,
    growth7d: 0,
    growth30d: 0,
    documentationScore: 0,
    communityScore: Math.round(popularity),
    completenessScore: 0,
    securityScore: 0,
    summary: null,
    features: [],
    pros: [],
    cons: [],
    targetUsers: null,
  };
}

async function getGitHubTop50(): Promise<Plugin[]> {
  if (githubCache && githubCache.expiresAt > Date.now()) return githubCache.plugins;
  const query = new URLSearchParams({ q: 'topic:dsh-plugin fork:false archived:false', sort: 'stars', order: 'desc', per_page: '100' });
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'HarnessRank',
  };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const response = await fetch(`https://api.github.com/search/repositories?${query}`, { headers });
  if (!response.ok) throw new Error(`GitHub search failed (${response.status})`);
  const data = await response.json() as GitHubSearchResponse;
  const plugins = data.items
    .filter((repo) => !repo.fork && !repo.archived && !excludedRepositories.has(repo.full_name.toLowerCase()))
    .slice(0, 50)
    .map(mapGitHubRepository);
  if (plugins.length < 50) throw new Error(`GitHub search returned only ${plugins.length} repositories`);
  githubCache = { expiresAt: Date.now() + GITHUB_REFRESH_MS, plugins };
  return plugins;
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const hasDatabase = Boolean(supabaseUrl && supabaseKey);

function mapPlugin(row: SupabasePlugin): Plugin {
  const repo = row.repositories;
  const ai = row.ai_summaries?.[0];
  const starHistory = (row.snapshots || [])
    .map((snapshot) => ({
      capturedAt: snapshot.captured_at || snapshot.created_at || `${snapshot.date}T00:00:00.000Z`,
      stars: snapshot.stars,
    }))
    .filter((snapshot) => Number.isFinite(snapshot.stars) && !Number.isNaN(Date.parse(snapshot.capturedAt)))
    .sort((a, b) => Date.parse(a.capturedAt) - Date.parse(b.capturedAt));
  return {
    id: row.id, githubId: repo.github_id, name: row.name, slug: row.slug, fullName: repo.full_name, owner: repo.owner,
    description: row.description || repo.description || '', category: row.category, url: repo.url, stars: repo.stars, starHistory, forks: repo.forks,
    openIssues: repo.open_issues, language: repo.language, license: repo.license, topics: repo.topics || [], createdAt: repo.created_at,
    updatedAt: repo.updated_at, pushedAt: repo.pushed_at, pluginDetectedAt: row.plugin_detected_at, installCommand: row.install_command,
    compatibilityStatus: row.compatibility_status || 'unknown', harnessVersion: row.harness_version || null, lastVerifiedAt: row.last_verified_at,
    harnessScore: row.harness_score || 0, momentumScore: row.momentum_score || 0, growth7d: row.growth_7d || 0, growth30d: row.growth_30d || 0,
    documentationScore: row.documentation_score || 0, communityScore: row.community_score || 0, completenessScore: row.completeness_score || 0,
    securityScore: row.security_score || 0, summary: ai?.summary || null, features: ai?.features || [], pros: ai?.pros || [], cons: ai?.cons || [], targetUsers: ai?.target_users || null,
  };
}

async function query(path: string) {
  if (!supabaseUrl || !supabaseKey) throw new Error('Supabase is not configured');
  const response = await fetch(`${supabaseUrl}/rest/v1/${path}`, {
    headers: { apikey: supabaseKey, Authorization: `Bearer ${supabaseKey}` },
    cache: 'no-store',
  });
  if (!response.ok) throw new Error(`Supabase query failed (${response.status})`);
  return response.json();
}

export async function getPlugins(): Promise<Plugin[]> {
  if (hasDatabase) {
    try {
      const since = encodeURIComponent(new Date(Date.now() - 8 * 86_400_000).toISOString());
      const rows = await query(`plugins?select=*,repositories(*),snapshots(captured_at,created_at,date,stars),ai_summaries(summary,features,pros,cons,target_users)&status=eq.published&snapshots.captured_at=gte.${since}`);
      if ((rows as SupabasePlugin[]).length > 0) return (rows as SupabasePlugin[]).map(mapPlugin);
    } catch (error) {
      console.warn('Hourly snapshots are not available yet; using live GitHub data:', error);
    }
  }
  try {
    return await getGitHubTop50();
  } catch (error) {
    console.warn('Using stored plugin data because GitHub live search is unavailable:', error);
  }
  return demoPlugins;
}

export async function getPluginBySlug(slug: string) {
  const plugins = await getPlugins();
  return plugins.find((plugin) => plugin.slug === slug) || null;
}

export async function getPlatformStats(source?: Plugin[]): Promise<PlatformStats> {
  const plugins = source || await getPlugins();
  return {
    plugins: plugins.length,
    repositories: new Set(plugins.map((plugin) => plugin.fullName)).size,
    verified: plugins.filter((plugin) => plugin.compatibilityStatus === 'passed').length,
    active: plugins.filter((plugin) => Date.now() - new Date(plugin.pushedAt).getTime() < 30 * 86_400_000).length,
  };
}
