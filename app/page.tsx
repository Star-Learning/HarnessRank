import Link from 'next/link';
import { CompatibilityBadge } from '@/components/compatibility-badge';
import { LiveSignalCard } from '@/components/live-signal-card';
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
          <div className="eyebrow"><span className="live-dot" /> The open plugin index</div>
          <h1>Know what&apos;s worth <em>installing.</em></h1>
          <p className="hero-description">A clearer way to discover DeepSeek Harness plugins—ranked by momentum, quality, and compatibility.</p>
          <div className="hero-actions"><Link className="primary-button" href="/ranking">Explore the ranking <span>→</span></Link><Link className="text-link" href="/submit">Submit your plugin <span>↗</span></Link></div>
        </div>
        {leader && <LiveSignalCard signals={featured.slice(0, 3).map((plugin) => ({ name: plugin.name, category: plugin.category, momentumScore: plugin.momentumScore, growth7d: plugin.growth7d, stars: plugin.stars }))} />}
      </section>

      <section className="stats-grid" aria-label="Platform statistics">
        {[[stats.plugins, 'Plugins indexed'], [stats.repositories, 'Repositories'], [stats.verified, 'Verified'], [stats.active, 'Active this month']].map(([value, label]) => <div className="stat" key={label}><strong>{value}</strong><span>{label}</span></div>)}
      </section>

      <div className="live-tape" aria-hidden="true"><div>{featured.concat(featured).map((plugin, index) => <span key={`${plugin.id}-${index}`}><i /> {plugin.name} <b>+{plugin.growth7d.toFixed(1)}%</b></span>)}</div></div>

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
        <div><span className="kicker">WHY HARNESSRANK</span><h2>Less noise.<br /><em>Better signals.</em></h2></div>
        <div className="method-grid">{[['01', 'Growth', 'Recent 7 and 30-day star velocity, normalized for plugin age.'], ['02', 'Quality', 'Activity, documentation, completeness, community, and basic hygiene.'], ['03', 'Compatibility', 'Explicit test status against current DeepSeek Harness versions.']].map(([number, title, text]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>
    </main>
  );
}
