import type { Metadata } from 'next';
import Link from 'next/link';
import { CATEGORIES } from '@/lib/types';
import { getPlugins } from '@/lib/database/plugins';
import { formatNumber, sortPlugins } from '@/lib/utils';
import { I18nText } from '@/components/language-provider';
import { categoryLabel } from '@/lib/i18n';

export const metadata: Metadata = { title: '插件分类', description: '按类别浏览 DeepSeek Harness 插件。' };

export default async function CategoriesPage() {
  const plugins = await getPlugins();
  return <main className="page-shell"><header className="page-hero"><span className="kicker"><I18nText zh="按能力探索" en="EXPLORE BY CAPABILITY" /></span><h1><I18nText zh="插件分类" en="Categories" /></h1><p><I18nText zh="从你想完成的任务出发，找到真正获得关注的插件。" en="Move from the job you need done to the plugins gaining real traction." /></p></header><section className="category-grid">
    {CATEGORIES.map((category, index) => { const entries = sortPlugins(plugins.filter((plugin) => plugin.category === category), 'score'); const leader = entries[0]; return <Link className="category-card" href={`/ranking?category=${category}`} key={category}><div className="category-card-top"><span>{String(index + 1).padStart(2, '0')}</span><b>{entries.length}</b></div><h2><I18nText zh={categoryLabel(category, 'zh')} en={category} /></h2><p><I18nText zh={categoryDescriptions[category].zh} en={categoryDescriptions[category].en} /></p><div>{leader ? <><span><I18nText zh="领先插件" en="Leading plugin" /></span><strong>{leader.name}</strong><small>{leader.harnessScore} <I18nText zh="分" en="score" /> · ★ {formatNumber(leader.stars)}</small></> : <span><I18nText zh="等待首个插件" en="Awaiting first plugin" /></span>}</div></Link>; })}
  </section></main>;
}

const categoryDescriptions: Record<(typeof CATEGORIES)[number], { zh: string; en: string }> = {
  Coding: { zh: '构建、审查、测试并理解代码库。', en: 'Build, review, test, and navigate codebases.' }, Vision: { zh: '理解图片、截图与视觉界面。', en: 'Understand images, screenshots, and visual interfaces.' }, Workflow: { zh: '组合可重复执行的多步骤自动化。', en: 'Compose repeatable multi-step automations.' }, Memory: { zh: '存储、检索并治理智能体上下文。', en: 'Store, retrieve, and govern agent context.' }, Agent: { zh: '协调专业智能体与任务委派。', en: 'Coordinate specialist agents and delegation.' }, Browser: { zh: '在开放网络中浏览与执行操作。', en: 'Navigate and act across the open web.' }, Research: { zh: '查找、验证并综合证据。', en: 'Find, verify, and synthesize evidence.' }, UI: { zh: '创建人在回路的交互界面。', en: 'Create human-in-the-loop interfaces.' }, Tools: { zh: '增加可靠的通用能力。', en: 'Add dependable general-purpose capabilities.' }, Models: { zh: '连接、路由并运行模型供应商。', en: 'Connect, route, and operate model providers.' }, Other: { zh: '难以归入单一类别的实用能力。', en: 'Useful capabilities that resist a narrow label.' },
};
