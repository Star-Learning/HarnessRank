import type { Metadata } from 'next';
import { PluginExplorer } from '@/components/plugin-explorer';
import { getPlugins } from '@/lib/database/plugins';
import { I18nText } from '@/components/language-provider';

export const metadata: Metadata = { title: '插件排行榜', description: '按评分、热度、Stars、增长和兼容性搜索与筛选 DeepSeek Harness 插件。' };

export default async function RankingPage({ searchParams }: { searchParams: Promise<{ sort?: string; category?: string; compatibility?: string }> }) {
  const query = await searchParams;
  const plugins = await getPlugins();
  return <main className="page-shell"><header className="page-hero"><span className="kicker"><I18nText zh={`完整索引 / ${plugins.length} 个插件`} en={`COMPLETE INDEX / ${plugins.length} PLUGINS`} /></span><h1><I18nText zh="插件排行榜" en="Plugin ranking" /></h1><p><I18nText zh="搜索整个生态，并按你最关注的信号重新排序。" en="Search the ecosystem and rank plugins by the signal that matters to you." /></p></header><PluginExplorer plugins={plugins} defaultSort={query.sort || 'score'} defaultCategory={query.category || 'All'} defaultCompatibility={query.compatibility || 'all'} /></main>;
}
