import type { Metadata } from 'next';
import Link from 'next/link';
import { CATEGORIES } from '@/lib/types';
import { getPlugins } from '@/lib/database/plugins';
import { formatNumber, sortPlugins } from '@/lib/utils';

export const metadata: Metadata = { title: 'Plugin Categories', description: 'Browse DeepSeek Harness plugins by category.' };

export default async function CategoriesPage() {
  const plugins = await getPlugins();
  return <main className="page-shell"><header className="page-hero"><span className="kicker">EXPLORE BY CAPABILITY</span><h1>Categories</h1><p>Move from the job you need done to the plugins gaining real traction.</p></header><section className="category-grid">
    {CATEGORIES.map((category, index) => { const entries = sortPlugins(plugins.filter((plugin) => plugin.category === category), 'score'); const leader = entries[0]; return <Link className="category-card" href={`/ranking?category=${category}`} key={category}><div className="category-card-top"><span>{String(index + 1).padStart(2, '0')}</span><b>{entries.length}</b></div><h2>{category}</h2><p>{categoryDescriptions[category]}</p><div>{leader ? <><span>Leading plugin</span><strong>{leader.name}</strong><small>{leader.harnessScore} score · ★ {formatNumber(leader.stars)}</small></> : <span>Awaiting first plugin</span>}</div></Link>; })}
  </section></main>;
}

const categoryDescriptions: Record<(typeof CATEGORIES)[number], string> = {
  Coding: 'Build, review, test, and navigate codebases.', Vision: 'Understand images, screenshots, and visual interfaces.', Workflow: 'Compose repeatable multi-step automations.', Memory: 'Store, retrieve, and govern agent context.', Agent: 'Coordinate specialist agents and delegation.', Browser: 'Navigate and act across the open web.', Research: 'Find, verify, and synthesize evidence.', UI: 'Create human-in-the-loop interfaces.', Tools: 'Add dependable general-purpose capabilities.', Models: 'Connect, route, and operate model providers.', Other: 'Useful capabilities that resist a narrow label.',
};
