import type { Metadata } from 'next';
import { PluginExplorer } from '@/components/plugin-explorer';
import { getPlugins } from '@/lib/database/plugins';

export const metadata: Metadata = { title: 'Plugin Ranking', description: 'Search, sort, and filter DeepSeek Harness plugins by score, momentum, stars, growth, and compatibility.' };

export default async function RankingPage({ searchParams }: { searchParams: Promise<{ sort?: string; category?: string; compatibility?: string }> }) {
  const query = await searchParams;
  const plugins = await getPlugins();
  return <main className="page-shell"><header className="page-hero"><span className="kicker">COMPLETE INDEX / {plugins.length} PLUGINS</span><h1>Plugin ranking</h1><p>Search the ecosystem and rank plugins by the signal that matters to you.</p></header><PluginExplorer plugins={plugins} defaultSort={query.sort || 'score'} defaultCategory={query.category || 'All'} defaultCompatibility={query.compatibility || 'all'} /></main>;
}
