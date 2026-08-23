'use client';

import { useMemo, useState } from 'react';
import type { Plugin } from '@/lib/types';
import { daysAgo, formatNumber, sortPlugins } from '@/lib/utils';

const views = [
  { id: 'momentum', label: 'Trending' },
  { id: 'score', label: 'Top rated' },
  { id: 'stars', label: 'Most starred' },
] as const;

export function HomeLeaderboard({ plugins }: { plugins: Plugin[] }) {
  const [view, setView] = useState<(typeof views)[number]['id']>('momentum');
  const ranked = useMemo(() => sortPlugins(plugins, view), [plugins, view]);

  return (
    <section className="home-board-list" aria-labelledby="leaderboard-title">
      <div className="board-toolbar">
        <div className="board-tabs" aria-label="Sort leaderboard">
          {views.map((item) => (
            <button
              className={view === item.id ? 'active' : ''}
              key={item.id}
              onClick={() => setView(item.id)}
              type="button"
              aria-pressed={view === item.id}
            >
              {item.label}
            </button>
          ))}
        </div>
        <span className="board-count"><i /> {ranked.length} repositories</span>
      </div>

      <div className="home-board-table">
        <div className="home-board-head" aria-hidden="true">
          <span>Rank / Repository</span><span>Category</span><span>Score</span><span>Momentum</span><span>Stars</span><span>Updated</span><span>GitHub</span>
        </div>
        <div className="home-board-rows" key={view}>
          {ranked.map((plugin, index) => (
            <a
              className="home-board-row"
              href={plugin.url}
              key={plugin.id}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${plugin.fullName} on GitHub`}
              style={{ animationDelay: `${Math.min(index * 32, 260)}ms` }}
            >
              <span className="board-repository">
                <b className={index < 3 ? 'rank-leading' : ''}>{String(index + 1).padStart(2, '0')}</b>
                <span><strong>{plugin.name}</strong><small>{plugin.fullName}</small><em>{plugin.description}</em></span>
              </span>
              <span className="board-category"><i />{plugin.category}</span>
              <strong className="board-score">{plugin.harnessScore}</strong>
              <span className="board-momentum"><i style={{ width: `${Math.max(12, plugin.momentumScore)}%` }} /><b>{plugin.momentumScore}</b></span>
              <span className="board-stars">★ {formatNumber(plugin.stars)}</span>
              <span className="board-updated">{daysAgo(plugin.pushedAt)}</span>
              <span className="board-github">Open <b aria-hidden="true">↗</b></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
