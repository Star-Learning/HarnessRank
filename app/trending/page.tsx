import type { Metadata } from 'next';
import { PluginExplorer } from '@/components/plugin-explorer';
import { getPlugins } from '@/lib/database/plugins';
import { I18nText } from '@/components/language-provider';

export const metadata: Metadata = { title: '趋势插件', description: '近期热度增长最快的 DeepSeek Harness 插件。' };

export default async function TrendingPage() {
  const plugins = await getPlugins();
  return <main className="page-shell"><header className="page-hero trending-hero"><div><span className="kicker"><I18nText zh="热度索引 / 每 6 小时更新" en="MOMENTUM INDEX / UPDATED EVERY 6H" /></span><h1><I18nText zh={<>正在流行<br /><em>就在此刻。</em></>} en={<>Trending<br /><em>right now.</em></>} /></h1><p><I18nText zh="综合增长、提交活跃度、兼容性、社区和新鲜度，发现快速上升的插件。" en="Fast-moving plugins weighted by growth, commit activity, compatibility, community, and freshness." /></p></div><aside><span><I18nText zh="热度公式" en="Momentum formula" /></span><ol><li><b>35%</b> <I18nText zh="Stars 增长" en="Star growth" /></li><li><b>20%</b> <I18nText zh="提交活跃度" en="Commit activity" /></li><li><b>20%</b> <I18nText zh="兼容性" en="Compatibility" /></li><li><b>15%</b> <I18nText zh="社区" en="Community" /></li><li><b>10%</b> <I18nText zh="插件新鲜度" en="Plugin freshness" /></li></ol></aside></header><PluginExplorer plugins={plugins} defaultSort="momentum" /></main>;
}
