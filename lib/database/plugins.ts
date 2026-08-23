import { demoPlugins } from '@/lib/data/demo';
import type { PlatformStats, Plugin } from '@/lib/types';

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
  ai_summaries?: Array<{ summary: string; features: string[]; pros: string[]; cons: string[]; target_users: string }>;
};

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const hasDatabase = Boolean(supabaseUrl && supabaseKey);

function mapPlugin(row: SupabasePlugin): Plugin {
  const repo = row.repositories;
  const ai = row.ai_summaries?.[0];
  return {
    id: row.id, githubId: repo.github_id, name: row.name, slug: row.slug, fullName: repo.full_name, owner: repo.owner,
    description: row.description || repo.description || '', category: row.category, url: repo.url, stars: repo.stars, forks: repo.forks,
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
  if (!hasDatabase) return demoPlugins;
  try {
    const rows = await query('plugins?select=*,repositories(*),ai_summaries(summary,features,pros,cons,target_users)&status=eq.published');
    return (rows as SupabasePlugin[]).map(mapPlugin);
  } catch (error) {
    console.warn('Using demo plugin data:', error);
    return demoPlugins;
  }
}

export async function getPluginBySlug(slug: string) {
  const plugins = await getPlugins();
  return plugins.find((plugin) => plugin.slug === slug) || null;
}

export async function getPlatformStats(): Promise<PlatformStats> {
  const plugins = await getPlugins();
  return {
    plugins: plugins.length,
    repositories: new Set(plugins.map((plugin) => plugin.fullName)).size,
    verified: plugins.filter((plugin) => plugin.compatibilityStatus === 'passed').length,
    active: plugins.filter((plugin) => Date.now() - new Date(plugin.pushedAt).getTime() < 30 * 86_400_000).length,
  };
}
