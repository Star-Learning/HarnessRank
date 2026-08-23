import { HomeLeaderboard } from '@/components/home-leaderboard';
import { getPlatformStats, getPlugins } from '@/lib/database/plugins';

export default async function Home() {
  const [plugins, stats] = await Promise.all([getPlugins(), getPlatformStats()]);

  return (
    <main className="home-board">
      <header className="home-board-intro">
        <div>
          <span className="board-kicker"><i /> Updated every 6 hours</span>
          <h1 id="leaderboard-title">Plugin leaderboard.</h1>
        </div>
        <div className="board-intro-copy">
          <p>DeepSeek Harness repositories ranked by real momentum, quality, and community signals.</p>
          <div><span><strong>{stats.plugins}</strong> indexed</span><span><strong>{stats.verified}</strong> verified</span><span><strong>{stats.active}</strong> active</span></div>
        </div>
      </header>
      <HomeLeaderboard plugins={plugins} />
    </main>
  );
}
