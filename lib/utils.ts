import type { CompatibilityStatus, Plugin } from '@/lib/types';

export function formatNumber(value: number) {
  return new Intl.NumberFormat('en', { notation: value >= 1000 ? 'compact' : 'standard', maximumFractionDigits: 1 }).format(value);
}

export function formatDate(value: string | null, language: 'zh' | 'en' = 'en') {
  if (!value) return language === 'zh' ? '暂无' : 'Not available';
  return new Intl.DateTimeFormat(language === 'zh' ? 'zh-CN' : 'en', { year: 'numeric', month: 'short', day: 'numeric' }).format(new Date(value));
}

export function daysAgo(value: string, language: 'zh' | 'en' = 'en') {
  const days = Math.max(0, Math.floor((Date.now() - new Date(value).getTime()) / 86_400_000));
  if (days === 0) return language === 'zh' ? '今天' : 'Today';
  return language === 'zh' ? `${days} 天前` : `${days}d ago`;
}

export function compatibilityLabel(status: CompatibilityStatus) {
  return { passed: 'Compatible', failed: 'Broken', unknown: 'Not tested', previous: 'Previous version' }[status];
}

export function sortPlugins(plugins: Plugin[], sort: string) {
  const copy = [...plugins];
  return copy.sort((a, b) => {
    if (sort === 'stars') return b.stars - a.stars;
    if (sort === 'growth7d') return b.growth7d - a.growth7d;
    if (sort === 'growth30d') return b.growth30d - a.growth30d;
    if (sort === 'updated') return +new Date(b.pushedAt) - +new Date(a.pushedAt);
    if (sort === 'newest') return +new Date(b.pluginDetectedAt) - +new Date(a.pluginDetectedAt);
    if (sort === 'momentum') return b.momentumScore - a.momentumScore;
    return b.harnessScore - a.harnessScore;
  });
}

export function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}
