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
          <span className="board-kicker"><i /> <I18nText zh={`GitHub 实时生态 · Top ${plugins.length}`} en={`Live GitHub ecosystem · Top ${plugins.length}`} /></span>
          <div className="ecosystem-wordmark">
            <span className="ecosystem-scan" aria-hidden="true" />
            <span className="ecosystem-dots" aria-hidden="true">{Array.from({ length: 18 }, (_, index) => <i key={index} />)}</span>
            <h1 id="leaderboard-title"><span>DeepSeek Harness</span><strong>Plugin</strong></h1>
            <span className="ecosystem-bars" aria-hidden="true">{Array.from({ length: 12 }, (_, index) => <i key={index} />)}</span>
          </div>
          <p><I18nText zh="真实 Stars 与小时级趋势，每小时刷新一次。" en="Real stars and hourly trend signals, refreshed every hour." /></p>
        </div>
        <DynamicTopic topics={topics} repositoryCount={stats.repositories} />
      </header>
      <HomeLeaderboard plugins={plugins} />
    </main>
  );
}
