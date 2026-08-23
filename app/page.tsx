import { HomeLeaderboard } from '@/components/home-leaderboard';
import { I18nText } from '@/components/language-provider';
import { getPlatformStats, getPlugins } from '@/lib/database/plugins';

export default async function Home() {
  const [plugins, stats] = await Promise.all([getPlugins(), getPlatformStats()]);

  return (
    <main className="home-board">
      <header className="home-board-intro">
        <div>
          <span className="board-kicker"><i /> <I18nText zh="每 6 小时更新" en="Updated every 6 hours" /></span>
          <h1 id="leaderboard-title"><I18nText zh="插件排行榜。" en="Plugin leaderboard." /></h1>
        </div>
        <div className="board-intro-copy">
          <p><I18nText zh="按照真实热度、项目质量和社区信号，对 DeepSeek Harness 插件仓库进行排名。" en="DeepSeek Harness repositories ranked by real momentum, quality, and community signals." /></p>
          <div><span><strong>{stats.plugins}</strong> <I18nText zh="已收录" en="indexed" /></span><span><strong>{stats.verified}</strong> <I18nText zh="已验证" en="verified" /></span><span><strong>{stats.active}</strong> <I18nText zh="活跃" en="active" /></span></div>
        </div>
      </header>
      <HomeLeaderboard plugins={plugins} />
    </main>
  );
}
