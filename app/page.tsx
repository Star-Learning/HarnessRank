import { HomeLeaderboard } from '@/components/home-leaderboard';
import { I18nText } from '@/components/language-provider';
import { DynamicTopic, type TopicSignal } from '@/components/dynamic-topic';
import { getPlatformStats, getPlugins } from '@/lib/database/plugins';

export default async function Home() {
  const plugins = await getPlugins();
  const stats = await getPlatformStats(plugins);
  const topicCounts = new Map<string, number>();
  for (const plugin of plugins) for (const topic of plugin.topics) {
    const normalized = topic.toLowerCase();
    if (!['dsh-plugin', 'deepseek-harness', 'dsh'].includes(normalized)) topicCounts.set(normalized, (topicCounts.get(normalized) || 0) + 1);
  }
  const topics: TopicSignal[] = [...topicCounts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6).map(([name, count]) => ({ name, count }));

  return (
    <main className="home-board">
      <header className="home-board-intro">
        <div className="board-title-block">
          <span className="board-kicker"><i /> <I18nText zh={`GitHub 实时数据 · Top ${plugins.length}`} en={`Live GitHub data · Top ${plugins.length}`} /></span>
          <h1 id="leaderboard-title"><I18nText zh="插件排行榜。" en="Plugin leaderboard." /></h1>
          <p><I18nText zh="Stars 直接来自 GitHub，每 6 小时刷新。" en="Stars come directly from GitHub and refresh every 6 hours." /></p>
        </div>
        <DynamicTopic topics={topics} repositoryCount={stats.repositories} />
      </header>
      <HomeLeaderboard plugins={plugins} />
    </main>
  );
}
