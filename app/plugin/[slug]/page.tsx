import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CompatibilityBadge } from '@/components/compatibility-badge';
import { CopyCommand } from '@/components/copy-command';
import { ScoreBreakdown } from '@/components/score-breakdown';
import { getPluginBySlug, getPlugins } from '@/lib/database/plugins';
import { formatDate, formatNumber, sortPlugins } from '@/lib/utils';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const plugin = await getPluginBySlug(slug);
  if (!plugin) return { title: 'Plugin not found' };
  const title = `${plugin.name} - DeepSeek Harness Plugin`;
  const description = `Discover ${plugin.name}, its Harness Score, GitHub activity, compatibility, installation, and alternatives.`;
  return { title, description, alternates: { canonical: `/plugin/${plugin.slug}` }, openGraph: { title, description, type: 'article', images: [] }, twitter: { title, description, images: [] } };
}

export default async function PluginDetailPage({ params }: Props) {
  const { slug } = await params;
  const [plugin, plugins] = await Promise.all([getPluginBySlug(slug), getPlugins()]);
  if (!plugin) notFound();
  const ranked = sortPlugins(plugins, 'score');
  const globalRank = ranked.findIndex((item) => item.id === plugin.id) + 1;
  const categoryRank = ranked.filter((item) => item.category === plugin.category).findIndex((item) => item.id === plugin.id) + 1;
  const activityDays = Math.floor((Date.now() - new Date(plugin.pushedAt).getTime()) / 86_400_000);

  return <main className="detail-page">
    <div className="detail-breadcrumb"><Link href="/ranking">Ranking</Link><span>/</span><Link href={`/ranking?category=${plugin.category}`}>{plugin.category}</Link><span>/</span><b>{plugin.name}</b></div>
    <section className="detail-hero">
      <div className="plugin-title-block"><span className="category-label"><i className="category-dot" />{plugin.category} plugin</span><h1>{plugin.name}</h1><p>{plugin.description}</p><div className="detail-actions"><a className="primary-button" href={plugin.url} target="_blank" rel="noreferrer">View on GitHub <span>↗</span></a>{plugin.installCommand && <CopyCommand command={plugin.installCommand} />}</div></div>
      <div className="score-panel"><div className="main-score"><span>HARNESS SCORE</span><strong>{plugin.harnessScore}</strong><small>/100</small></div><div className="secondary-score"><span>Momentum</span><b>{plugin.momentumScore}</b></div><div className="rank-pair"><span>Global rank <b>#{globalRank}</b></span><span>Category rank <b>#{categoryRank}</b></span></div></div>
    </section>

    <section className="metric-band">
      <div><span>Stars</span><strong>★ {formatNumber(plugin.stars)}</strong></div><div><span>7d growth</span><strong className="positive">+{plugin.growth7d.toFixed(1)}%</strong></div><div><span>30d growth</span><strong className="positive">+{plugin.growth30d.toFixed(1)}%</strong></div><div><span>Compatibility</span><CompatibilityBadge status={plugin.compatibilityStatus} /></div><div><span>Last pushed</span><strong>{formatDate(plugin.pushedAt)}</strong></div>
    </section>

    <div className="detail-grid">
      <div className="detail-main">
        <section className="detail-section"><div className="section-label"><span>01</span><h2>AI readout</h2></div>{plugin.summary ? <div className="ai-summary"><div className="ai-intro"><span>PLUGIN PURPOSE</span><p>{plugin.summary}</p></div><div className="summary-columns"><div><h3>Core capabilities</h3><ul>{plugin.features.map((feature) => <li key={feature}>{feature}</li>)}</ul></div><div><h3>Best for</h3><p>{plugin.targetUsers}</p><h3>Strengths</h3><ul>{plugin.pros.map((pro) => <li key={pro}>{pro}</li>)}</ul></div></div>{plugin.cons.length > 0 && <div className="caveats"><h3>Things to know</h3><ul>{plugin.cons.map((con) => <li key={con}>{con}</li>)}</ul></div>}</div> : <div className="unavailable"><strong>AI summary unavailable</strong><p>Configure the DeepSeek API to generate a structured README summary.</p></div>}</section>
        <section className="detail-section"><div className="section-label"><span>02</span><h2>Score breakdown</h2></div><ScoreBreakdown items={[{ label: 'Growth', value: Math.min(100, Math.round(plugin.growth7d * 3)), weight: '25%' }, { label: 'Activity', value: Math.max(0, Math.min(100, 100 - activityDays * 4)), weight: '20%' }, { label: 'Compatibility', value: plugin.compatibilityStatus === 'passed' ? 100 : plugin.compatibilityStatus === 'previous' ? 70 : plugin.compatibilityStatus === 'unknown' ? 40 : 0, weight: '20%' }, { label: 'Documentation', value: plugin.documentationScore, weight: '10%' }, { label: 'Community', value: plugin.communityScore, weight: '10%' }, { label: 'Completeness', value: plugin.completenessScore, weight: '10%' }, { label: 'Security hygiene', value: plugin.securityScore, weight: '5%' }]} /><p className="score-disclaimer">Security hygiene is a basic repository check, not a security audit.</p></section>
      </div>
      <aside className="detail-aside">
        <section><span className="kicker">REPOSITORY</span><dl><div><dt>Author</dt><dd>{plugin.owner}</dd></div><div><dt>Language</dt><dd>{plugin.language || 'Unknown'}</dd></div><div><dt>License</dt><dd>{plugin.license || 'Not detected'}</dd></div><div><dt>Forks</dt><dd>{formatNumber(plugin.forks)}</dd></div><div><dt>Open issues</dt><dd>{formatNumber(plugin.openIssues)}</dd></div><div><dt>Repository created</dt><dd>{formatDate(plugin.createdAt)}</dd></div><div><dt>Plugin detected</dt><dd>{formatDate(plugin.pluginDetectedAt)}</dd></div></dl></section>
        <section><span className="kicker">VERIFICATION</span><div className="verification-status"><CompatibilityBadge status={plugin.compatibilityStatus} />{plugin.harnessVersion && <p>Tested with DeepSeek Harness <b>{plugin.harnessVersion}</b></p>}<small>{plugin.lastVerifiedAt ? `Last checked ${formatDate(plugin.lastVerifiedAt)}` : 'No compatibility run recorded'}</small></div></section>
        <section><span className="kicker">TOPICS</span><div className="topic-list">{plugin.topics.map((topic) => <span key={topic}>{topic}</span>)}</div></section>
      </aside>
    </div>
  </main>;
}
