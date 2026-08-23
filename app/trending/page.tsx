import type { Metadata } from 'next';
import { PluginExplorer } from '@/components/plugin-explorer';
import { getPlugins } from '@/lib/database/plugins';

export const metadata: Metadata = { title: 'Trending Plugins', description: 'DeepSeek Harness plugins with the strongest recent momentum.' };

export default async function TrendingPage() {
  const plugins = await getPlugins();
  return <main className="page-shell"><header className="page-hero trending-hero"><div><span className="kicker">MOMENTUM INDEX / UPDATED EVERY 6H</span><h1>Trending<br /><em>right now.</em></h1><p>Fast-moving plugins weighted by growth, commit activity, compatibility, community, and freshness.</p></div><aside><span>Momentum formula</span><ol><li><b>35%</b> Star growth</li><li><b>20%</b> Commit activity</li><li><b>20%</b> Compatibility</li><li><b>15%</b> Community</li><li><b>10%</b> Plugin freshness</li></ol></aside></header><PluginExplorer plugins={plugins} defaultSort="momentum" /></main>;
}
