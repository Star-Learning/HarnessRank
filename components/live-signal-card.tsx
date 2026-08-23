'use client';

import { useEffect, useMemo, useState } from 'react';
import { formatNumber } from '@/lib/utils';

type Signal = {
  name: string;
  category: string;
  momentumScore: number;
  growth7d: number;
  stars: number;
};

export function LiveSignalCard({ signals }: { signals: Signal[] }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (signals.length < 2) return;
    const timer = window.setInterval(() => setActive((current) => (current + 1) % signals.length), 4200);
    return () => window.clearInterval(timer);
  }, [signals.length]);

  const signal = signals[active];
  const bars = useMemo(() => {
    if (!signal) return [];
    return Array.from({ length: 18 }, (_, index) => {
      const wave = 24 + index * 2.8 + Math.sin(index * 1.4 + active) * 12;
      return Math.max(18, Math.min(92, wave + signal.growth7d / 3));
    });
  }, [signal, active]);

  if (!signal) return null;

  return (
    <aside className="live-signal-card" aria-label="Live momentum signal">
      <div className="live-card-head">
        <span><i /> Live momentum</span>
        <small>auto-refresh</small>
      </div>
      <div className="live-card-body" key={signal.name}>
        <div className="live-rank"><span>0{active + 1}</span><em>{signal.category}</em></div>
        <h2>{signal.name}</h2>
        <div className="live-chart" aria-hidden="true">{bars.map((height, index) => <i key={index} style={{ height: `${height}%`, animationDelay: `${index * 28}ms` }} />)}</div>
        <div className="live-metrics">
          <div><span>Momentum</span><strong>{signal.momentumScore}</strong></div>
          <div><span>7d growth</span><strong>+{signal.growth7d.toFixed(1)}%</strong></div>
          <div><span>Stars</span><strong>{formatNumber(signal.stars)}</strong></div>
        </div>
      </div>
      <div className="signal-dots" aria-label="Select a momentum signal">
        {signals.map((item, index) => <button className={index === active ? 'active' : ''} key={item.name} onClick={() => setActive(index)} aria-label={`Show ${item.name}`} />)}
      </div>
    </aside>
  );
}
