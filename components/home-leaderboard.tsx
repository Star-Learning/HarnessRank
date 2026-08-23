'use client';

import { useMemo, useState } from 'react';
import type { Plugin } from '@/lib/types';
import { daysAgo, formatNumber, sortPlugins } from '@/lib/utils';
import { useLanguage } from '@/components/language-provider';
import { categoryLabel } from '@/lib/i18n';
import { TrendSparkline } from '@/components/trend-sparkline';

const views = [
  { id: 'stars', zh: 'GitHub Stars', en: 'GitHub Stars' },
  { id: 'momentum', zh: '趋势热门', en: 'Trending' },
  { id: 'score', zh: '综合评分', en: 'Top rated' },
] as const;

export function HomeLeaderboard({ plugins }: { plugins: Plugin[] }) {
  const [view, setView] = useState<(typeof views)[number]['id']>('stars');
  const [trendRange, setTrendRange] = useState<24 | 168>(168);
  const { language } = useLanguage();
  const ranked = useMemo(() => sortPlugins(plugins, view), [plugins, view]);

  return (
    <section className="home-board-list" aria-labelledby="leaderboard-title">
      <div className="board-toolbar">
        <div className="board-tabs" aria-label={language === 'zh' ? '排行榜排序' : 'Sort leaderboard'}>
          {views.map((item) => (
            <button
              className={view === item.id ? 'active' : ''}
              key={item.id}
              onClick={() => setView(item.id)}
              type="button"
              aria-pressed={view === item.id}
            >
              {language === 'zh' ? item.zh : item.en}
            </button>
          ))}
        </div>
        <div className="board-toolbar-meta">
          <span className="trend-range" aria-label={language === 'zh' ? '趋势时间范围' : 'Trend range'}>
            <button className={trendRange === 24 ? 'active' : ''} onClick={() => setTrendRange(24)} type="button">24H</button>
            <button className={trendRange === 168 ? 'active' : ''} onClick={() => setTrendRange(168)} type="button">7D</button>
          </span>
          <span className="board-count"><i /> {ranked.length} {language === 'zh' ? '个仓库' : 'repositories'}</span>
        </div>
      </div>

      <div className="home-board-table">
        <div className="home-board-head" aria-hidden="true">
          <span>{language === 'zh' ? '排名 / 仓库' : 'Rank / Repository'}</span><span>{language === 'zh' ? '类别' : 'Category'}</span><span>{language === 'zh' ? '评分' : 'Score'}</span><span>{language === 'zh' ? 'Star 趋势' : 'Star trend'}</span><span>Stars</span><span>{language === 'zh' ? '更新' : 'Updated'}</span><span>GitHub</span>
        </div>
        <div className="home-board-rows" key={view}>
          {ranked.map((plugin, index) => (
            <a
              className="home-board-row"
              href={plugin.url}
              key={plugin.id}
              target="_blank"
              rel="noreferrer"
              aria-label={language === 'zh' ? `在 GitHub 打开 ${plugin.fullName}` : `Open ${plugin.fullName} on GitHub`}
              style={{ animationDelay: `${Math.min(index * 32, 260)}ms` }}
            >
              <span className="board-repository">
                <b className={index < 3 ? 'rank-leading' : ''}>{String(index + 1).padStart(2, '0')}</b>
                <span><strong>{plugin.name}</strong><small>{plugin.fullName}</small><em>{language === 'zh' ? plugin.descriptionZh || plugin.description : plugin.description}</em></span>
              </span>
              <span className="board-category"><i />{categoryLabel(plugin.category, language)}</span>
              <strong className="board-score">{plugin.harnessScore}</strong>
              <span className="board-trend"><TrendSparkline history={plugin.starHistory} range={trendRange} /></span>
              <span className="board-stars">★ {formatNumber(plugin.stars)}</span>
              <span className="board-updated">{daysAgo(plugin.pushedAt, language)}</span>
              <span className="board-github">{language === 'zh' ? '打开' : 'Open'} <b aria-hidden="true">↗</b></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
