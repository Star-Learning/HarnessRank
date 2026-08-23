import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CompatibilityBadge } from '@/components/compatibility-badge';
import { CopyCommand } from '@/components/copy-command';
import { ScoreBreakdown } from '@/components/score-breakdown';
import { I18nText } from '@/components/language-provider';
import { PluginNarrative } from '@/components/plugin-narrative';
import { getPluginBySlug, getPlugins } from '@/lib/database/plugins';
import { formatDate, formatNumber, sortPlugins } from '@/lib/utils';
import { categoryLabel } from '@/lib/i18n';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const plugin = await getPluginBySlug(slug);
  if (!plugin) return { title: '未找到插件' };
  const title = `${plugin.name} - DeepSeek Harness 插件`;
  const description = `查看 ${plugin.name} 的综合评分、GitHub 活跃度、兼容性和安装信息。`;
  return { title, description, alternates: { canonical: `/plugin/${plugin.slug}` }, openGraph: { title, description, type: 'article', images: [] }, twitter: { title, description, images: [] } };
}

export default async function PluginDetailPage({ params }: Props) {
  const { slug } = await params;
  const [plugin, plugins] = await Promise.all([getPluginBySlug(slug), getPlugins()]);
  if (!plugin) notFound();
  const ranked = sortPlugins(plugins, 'score');
  const globalRank = ranked.findIndex((item) => item.id === plugin.id) + 1;
  const categoryRank = ranked.filter((item) => item.category === plugin.category).findIndex((item) => item.id === plugin.id) + 1;
  const activityScore = Math.min(100, Math.round(plugin.momentumScore * .9 + 8));

  return <main className="detail-page">
    <div className="detail-breadcrumb"><Link href="/"><I18nText zh="排行榜" en="Ranking" /></Link><span>/</span><Link href={`/ranking?category=${plugin.category}`}><I18nText zh={categoryLabel(plugin.category, 'zh')} en={plugin.category} /></Link><span>/</span><b>{plugin.name}</b></div>
    <section className="detail-hero">
      <div className="plugin-title-block"><span className="category-label"><i className="category-dot" /><I18nText zh={`${categoryLabel(plugin.category, 'zh')}插件`} en={`${plugin.category} plugin`} /></span><h1>{plugin.name}</h1><p><I18nText zh={plugin.descriptionZh || plugin.description} en={plugin.description} /></p><div className="detail-actions"><a className="primary-button" href={plugin.url} target="_blank" rel="noreferrer"><I18nText zh="在 GitHub 查看" en="View on GitHub" /> <span>↗</span></a>{plugin.installCommand && <CopyCommand command={plugin.installCommand} />}</div></div>
      <div className="score-panel"><div className="main-score"><span><I18nText zh="综合评分" en="HARNESS SCORE" /></span><strong>{plugin.harnessScore}</strong><small>/100</small></div><div className="secondary-score"><span><I18nText zh="热度" en="Momentum" /></span><b>{plugin.momentumScore}</b></div><div className="rank-pair"><span><I18nText zh="总榜排名" en="Global rank" /> <b>#{globalRank}</b></span><span><I18nText zh="分类排名" en="Category rank" /> <b>#{categoryRank}</b></span></div></div>
    </section>

    <section className="metric-band">
      <div><span>Stars</span><strong>★ {formatNumber(plugin.stars)}</strong></div><div><span><I18nText zh="7 日增长" en="7d growth" /></span><strong className="positive">+{plugin.growth7d.toFixed(1)}%</strong></div><div><span><I18nText zh="30 日增长" en="30d growth" /></span><strong className="positive">+{plugin.growth30d.toFixed(1)}%</strong></div><div><span><I18nText zh="兼容性" en="Compatibility" /></span><CompatibilityBadge status={plugin.compatibilityStatus} /></div><div><span><I18nText zh="最近提交" en="Last pushed" /></span><strong><I18nText zh={formatDate(plugin.pushedAt, 'zh')} en={formatDate(plugin.pushedAt, 'en')} /></strong></div>
    </section>

    <div className="detail-grid">
      <div className="detail-main">
        <section className="detail-section"><div className="section-label"><span>01</span><h2><I18nText zh="AI 解读" en="AI readout" /></h2></div><PluginNarrative plugin={plugin} /></section>
        <section className="detail-section"><div className="section-label"><span>02</span><h2><I18nText zh="评分构成" en="Score breakdown" /></h2></div><ScoreBreakdown items={[{ label: 'Growth', labelZh: '增长', value: Math.min(100, Math.round(plugin.growth7d * 3)), weight: '25%' }, { label: 'Activity', labelZh: '活跃度', value: activityScore, weight: '20%' }, { label: 'Compatibility', labelZh: '兼容性', value: plugin.compatibilityStatus === 'passed' ? 100 : plugin.compatibilityStatus === 'previous' ? 70 : plugin.compatibilityStatus === 'unknown' ? 40 : 0, weight: '20%' }, { label: 'Documentation', labelZh: '文档', value: plugin.documentationScore, weight: '10%' }, { label: 'Community', labelZh: '社区', value: plugin.communityScore, weight: '10%' }, { label: 'Completeness', labelZh: '完整度', value: plugin.completenessScore, weight: '10%' }, { label: 'Security hygiene', labelZh: '安全卫生', value: plugin.securityScore, weight: '5%' }]} /><p className="score-disclaimer"><I18nText zh="安全卫生仅表示基础仓库检查，不等同于安全审计。" en="Security hygiene is a basic repository check, not a security audit." /></p></section>
      </div>
      <aside className="detail-aside">
        <section><span className="kicker"><I18nText zh="仓库" en="REPOSITORY" /></span><dl><div><dt><I18nText zh="作者" en="Author" /></dt><dd>{plugin.owner}</dd></div><div><dt><I18nText zh="语言" en="Language" /></dt><dd>{plugin.language || <I18nText zh="未知" en="Unknown" />}</dd></div><div><dt><I18nText zh="许可证" en="License" /></dt><dd>{plugin.license || <I18nText zh="未检测" en="Not detected" />}</dd></div><div><dt>Forks</dt><dd>{formatNumber(plugin.forks)}</dd></div><div><dt><I18nText zh="开放 Issues" en="Open issues" /></dt><dd>{formatNumber(plugin.openIssues)}</dd></div><div><dt><I18nText zh="仓库创建" en="Repository created" /></dt><dd><I18nText zh={formatDate(plugin.createdAt, 'zh')} en={formatDate(plugin.createdAt, 'en')} /></dd></div><div><dt><I18nText zh="插件收录" en="Plugin detected" /></dt><dd><I18nText zh={formatDate(plugin.pluginDetectedAt, 'zh')} en={formatDate(plugin.pluginDetectedAt, 'en')} /></dd></div></dl></section>
        <section><span className="kicker"><I18nText zh="验证" en="VERIFICATION" /></span><div className="verification-status"><CompatibilityBadge status={plugin.compatibilityStatus} />{plugin.harnessVersion && <p><I18nText zh="已测试 DeepSeek Harness" en="Tested with DeepSeek Harness" /> <b>{plugin.harnessVersion}</b></p>}<small>{plugin.lastVerifiedAt ? <I18nText zh={`最近检查 ${formatDate(plugin.lastVerifiedAt, 'zh')}`} en={`Last checked ${formatDate(plugin.lastVerifiedAt, 'en')}`} /> : <I18nText zh="暂无兼容性测试记录" en="No compatibility run recorded" />}</small></div></section>
        <section><span className="kicker"><I18nText zh="主题" en="TOPICS" /></span><div className="topic-list">{plugin.topics.map((topic) => <span key={topic}>{topic}</span>)}</div></section>
      </aside>
    </div>
  </main>;
}
