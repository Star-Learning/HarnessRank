'use client';

import { useMemo, useState } from 'react';
import { CATEGORIES, type Plugin } from '@/lib/types';
import { CompatibilityBadge } from '@/components/compatibility-badge';
import { daysAgo, formatNumber, sortPlugins } from '@/lib/utils';
import { useLanguage } from '@/components/language-provider';
import { categoryLabel } from '@/lib/i18n';

export function PluginExplorer({ plugins, defaultSort = 'score', defaultCategory = 'All', defaultCompatibility = 'all' }: { plugins: Plugin[]; defaultSort?: string; defaultCategory?: string; defaultCompatibility?: string }) {
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState(defaultSort);
  const [category, setCategory] = useState(defaultCategory);
  const [compatibility, setCompatibility] = useState(defaultCompatibility);
  const [minStars, setMinStars] = useState(0);
  const { language } = useLanguage();

  const filtered = useMemo(() => {
    const needle = search.trim().toLowerCase();
    const result = plugins.filter((plugin) => {
      const searchable = `${plugin.name} ${plugin.fullName} ${plugin.description} ${plugin.descriptionZh || ''} ${plugin.summary || ''} ${plugin.summaryZh || ''}`.toLowerCase();
      return (!needle || searchable.includes(needle)) && (category === 'All' || plugin.category === category) &&
        (compatibility === 'all' || plugin.compatibilityStatus === compatibility) && plugin.stars >= minStars;
    });
    return sortPlugins(result, sort);
  }, [plugins, search, sort, category, compatibility, minStars]);

  return (
    <>
      <div className="explorer-controls">
        <label className="search-control"><span aria-hidden="true">⌕</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={language === 'zh' ? '搜索插件、仓库或简介…' : 'Search plugins, repositories, summaries…'} aria-label={language === 'zh' ? '搜索插件' : 'Search plugins'} /></label>
        <label><span>{language === 'zh' ? '排序' : 'Sort by'}</span><select value={sort} onChange={(event) => setSort(event.target.value)}>
          <option value="score">{language === 'zh' ? '综合评分' : 'Harness Score'}</option><option value="momentum">{language === 'zh' ? '热度' : 'Momentum'}</option><option value="stars">Stars</option>
          <option value="growth7d">{language === 'zh' ? '7 日增长' : '7d Growth'}</option><option value="growth30d">{language === 'zh' ? '30 日增长' : '30d Growth'}</option><option value="updated">{language === 'zh' ? '最近更新' : 'Recently Updated'}</option><option value="newest">{language === 'zh' ? '最新收录' : 'Newest'}</option>
        </select></label>
        <label><span>{language === 'zh' ? '类别' : 'Category'}</span><select value={category} onChange={(event) => setCategory(event.target.value)}><option value="All">{language === 'zh' ? '全部' : 'All'}</option>{CATEGORIES.map((item) => <option value={item} key={item}>{categoryLabel(item, language)}</option>)}</select></label>
        <label><span>{language === 'zh' ? '兼容性' : 'Compatibility'}</span><select value={compatibility} onChange={(event) => setCompatibility(event.target.value)}><option value="all">{language === 'zh' ? '全部状态' : 'All statuses'}</option><option value="passed">{language === 'zh' ? '已兼容' : 'Compatible'}</option><option value="previous">{language === 'zh' ? '兼容旧版本' : 'Previous version'}</option><option value="unknown">{language === 'zh' ? '未测试' : 'Not tested'}</option><option value="failed">{language === 'zh' ? '不兼容' : 'Broken'}</option></select></label>
        <label><span>{language === 'zh' ? '最低 Stars' : 'Minimum stars'}</span><select value={minStars} onChange={(event) => setMinStars(Number(event.target.value))}><option value="0">{language === 'zh' ? '不限' : 'Any'}</option><option value="100">100+</option><option value="500">500+</option><option value="1000">1K+</option><option value="2500">2.5K+</option></select></label>
      </div>

      <div className="result-meta"><span>{filtered.length} {language === 'zh' ? '个结果' : 'results'}</span><span>{language === 'zh' ? '实时索引' : 'Live index'}</span></div>
      <div className="explorer-table">
        <div className="explorer-head" aria-hidden="true"><span># / {language === 'zh' ? '插件' : 'Plugin'}</span><span>{language === 'zh' ? '类别' : 'Category'}</span><span>{language === 'zh' ? '评分' : 'Score'}</span><span>7d</span><span>30d</span><span>Stars</span><span>{language === 'zh' ? '更新' : 'Updated'}</span><span>{language === 'zh' ? '状态' : 'Status'}</span></div>
        {filtered.map((plugin, index) => (
          <a className="explorer-row" href={plugin.url} key={plugin.id} target="_blank" rel="noreferrer" aria-label={language === 'zh' ? `在 GitHub 打开 ${plugin.fullName}` : `Open ${plugin.fullName} on GitHub`}>
            <span className="plugin-identity"><b>{String(index + 1).padStart(2, '0')}</b><span><strong>{plugin.name}</strong><small>{plugin.fullName}</small><em>{language === 'zh' ? plugin.descriptionZh || plugin.description : plugin.description}</em></span></span>
            <span><i className="category-dot" />{categoryLabel(plugin.category, language)}</span>
            <strong className="table-score">{plugin.harnessScore}</strong>
            <span className="positive">+{plugin.growth7d.toFixed(1)}%</span><span>+{plugin.growth30d.toFixed(1)}%</span>
            <span>★ {formatNumber(plugin.stars)}</span><span>{daysAgo(plugin.pushedAt, language)}</span>
            <CompatibilityBadge status={plugin.compatibilityStatus} compact />
          </a>
        ))}
        {filtered.length === 0 && <div className="empty-state"><strong>{language === 'zh' ? '没有符合筛选条件的插件。' : 'No plugins match those filters.'}</strong><p>{language === 'zh' ? '请尝试扩大搜索范围或重置筛选项。' : 'Try a broader search or reset one of the filters.'}</p></div>}
      </div>
    </>
  );
}
