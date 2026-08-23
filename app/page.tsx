import Link from 'next/link';
import { CompatibilityBadge } from '@/components/compatibility-badge';
import { getPlatformStats, getPlugins } from '@/lib/database/plugins';
import { formatNumber, sortPlugins } from '@/lib/utils';

export default async function Home() {
  const [plugins, stats] = await Promise.all([getPlugins(), getPlatformStats()]);
  const featured = sortPlugins(plugins, 'momentum').slice(0, 5);
  const leader = featured[0];

  return (
    <main>
      <section className="hero-shell">
        <div className="hero-copy">
          <div className="eyebrow"><span className="live-dot" /> Live plugin intelligence</div>
          <h1>Find what&apos;s moving in the <em>Harness</em> ecosystem.</h1>
          <p className="hero-description">Open-source DeepSeek Harness plugins ranked by real momentum, quality, and compatibility—not just stars.</p>
          <div className="hero-actions"><Link className="primary-button" href="/ranking">Explore the ranking <span>→</span></Link><Link className="text-link" href="/submit">Submit your plugin <span>↗</span></Link></div>
        </div>
        {leader && <aside className="signal-card" aria-label="This week's leading plugin">
          <div className="signal-topline"><span>WEEK 34 / SIGNAL</span><span className="status-pill">RISING</span></div>
          <div className="signal-chart" aria-hidden="true">{[32, 40, 37, 52, 49, 67, 63, 78, 84, leader.momentumScore].map((height, index) => <span key={index} style={{ height: `${height}%` }} />)}</div>
          <div className="signal-footer"><div><span className="label">TOP MOMENTUM</span><strong>{leader.name}</strong></div><div className="signal-score">{leader.momentumScore}<span>/100</span></div></div>
        </aside>}
      </section>

      <section className="stats-grid" aria-label="Platform statistics">
        {[[stats.plugins, 'Plugins indexed'], [stats.repositories, 'Repositories'], [stats.verified, 'Verified'], [stats.active, 'Active this month']].map(([value, label]) => <div className="stat" key={label}><strong>{value}</strong><span>{label}</span></div>)}
      </section>

      <section className="ranking-preview">
        <div className="section-heading"><div><span className="kicker">THE INDEX / FRESH DATA</span><h2>Trending now</h2></div><Link className="view-all" href="/trending">View full index <span>→</span></Link></div>
        <div className="ranking-tabs"><Link className="active" href="/trending">🔥 Trending</Link><Link href="/ranking?sort=stars">Most starred</Link><Link href="/ranking?sort=newest">New</Link><Link href="/ranking?sort=growth7d">Fast growing</Link><Link href="/ranking?compatibility=passed">Compatible</Link></div>
        <div className="ranking-table">
          <div className="table-head" aria-hidden="true"><span>Rank / Plugin</span><span>Category</span><span>Score</span><span>7d growth</span><span>Stars</span><span>Compatibility</span></div>
          {featured.map((plugin, index) => <Link className="plugin-row" href={`/plugin/${plugin.slug}`} key={plugin.id}>
            <span className="plugin-identity"><b>{String(index + 1).padStart(2, '0')}</b><span><strong>{plugin.name}</strong><small>{plugin.fullName}</small></span></span>
            <span><i className="category-dot" />{plugin.category}</span><strong>{plugin.harnessScore}</strong><span className="positive">+{plugin.growth7d.toFixed(1)}%</span><span>★ {formatNumber(plugin.stars)}</span><CompatibilityBadge status={plugin.compatibilityStatus} compact />
          </Link>)}
        </div>
      </section>

      <section className="method-strip">
        <div><span className="kicker">WHY HARNESSRANK</span><h2>Stars are a signal.<br /><em>Not the whole story.</em></h2></div>
        <div className="method-grid">{[['01', 'Growth', 'Recent 7 and 30-day star velocity, normalized for plugin age.'], ['02', 'Quality', 'Activity, documentation, completeness, community, and basic hygiene.'], ['03', 'Compatibility', 'Explicit test status against current DeepSeek Harness versions.']].map(([number, title, text]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>
    </main>
  );
}
