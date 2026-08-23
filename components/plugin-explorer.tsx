'use client';

import { useMemo, useState } from 'react';
import { CATEGORIES, type Plugin } from '@/lib/types';
import { CompatibilityBadge } from '@/components/compatibility-badge';
import { daysAgo, formatNumber, sortPlugins } from '@/lib/utils';

export function PluginExplorer({ plugins, defaultSort = 'score', defaultCategory = 'All', defaultCompatibility = 'all' }: { plugins: Plugin[]; defaultSort?: string; defaultCategory?: string; defaultCompatibility?: string }) {
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState(defaultSort);
  const [category, setCategory] = useState(defaultCategory);
  const [compatibility, setCompatibility] = useState(defaultCompatibility);
  const [minStars, setMinStars] = useState(0);

  const filtered = useMemo(() => {
    const needle = search.trim().toLowerCase();
    const result = plugins.filter((plugin) => {
      const searchable = `${plugin.name} ${plugin.fullName} ${plugin.description} ${plugin.summary || ''}`.toLowerCase();
      return (!needle || searchable.includes(needle)) && (category === 'All' || plugin.category === category) &&
        (compatibility === 'all' || plugin.compatibilityStatus === compatibility) && plugin.stars >= minStars;
    });
    return sortPlugins(result, sort);
  }, [plugins, search, sort, category, compatibility, minStars]);

  return (
    <>
      <div className="explorer-controls">
        <label className="search-control"><span aria-hidden="true">⌕</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search plugins, repositories, summaries…" aria-label="Search plugins" /></label>
        <label><span>Sort by</span><select value={sort} onChange={(event) => setSort(event.target.value)}>
          <option value="score">Harness Score</option><option value="momentum">Momentum</option><option value="stars">Stars</option>
          <option value="growth7d">7d Growth</option><option value="growth30d">30d Growth</option><option value="updated">Recently Updated</option><option value="newest">Newest</option>
        </select></label>
        <label><span>Category</span><select value={category} onChange={(event) => setCategory(event.target.value)}><option>All</option>{CATEGORIES.map((item) => <option key={item}>{item}</option>)}</select></label>
        <label><span>Compatibility</span><select value={compatibility} onChange={(event) => setCompatibility(event.target.value)}><option value="all">All statuses</option><option value="passed">Compatible</option><option value="previous">Previous version</option><option value="unknown">Not tested</option><option value="failed">Broken</option></select></label>
        <label><span>Minimum stars</span><select value={minStars} onChange={(event) => setMinStars(Number(event.target.value))}><option value="0">Any</option><option value="100">100+</option><option value="500">500+</option><option value="1000">1K+</option><option value="2500">2.5K+</option></select></label>
      </div>

      <div className="result-meta"><span>{filtered.length} results</span><span>Live index</span></div>
      <div className="explorer-table">
        <div className="explorer-head" aria-hidden="true"><span># / Plugin</span><span>Category</span><span>Score</span><span>7d</span><span>30d</span><span>Stars</span><span>Updated</span><span>Status</span></div>
        {filtered.map((plugin, index) => (
          <a className="explorer-row" href={plugin.url} key={plugin.id} target="_blank" rel="noreferrer" aria-label={`Open ${plugin.fullName} on GitHub`}>
            <span className="plugin-identity"><b>{String(index + 1).padStart(2, '0')}</b><span><strong>{plugin.name}</strong><small>{plugin.fullName}</small><em>{plugin.description}</em></span></span>
            <span><i className="category-dot" />{plugin.category}</span>
            <strong className="table-score">{plugin.harnessScore}</strong>
            <span className="positive">+{plugin.growth7d.toFixed(1)}%</span><span>+{plugin.growth30d.toFixed(1)}%</span>
            <span>★ {formatNumber(plugin.stars)}</span><span>{daysAgo(plugin.pushedAt)}</span>
            <CompatibilityBadge status={plugin.compatibilityStatus} compact />
          </a>
        ))}
        {filtered.length === 0 && <div className="empty-state"><strong>No plugins match those filters.</strong><p>Try a broader search or reset one of the filters.</p></div>}
      </div>
    </>
  );
}
