'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useLanguage } from '@/components/language-provider';
import type { StarHistoryPoint } from '@/lib/types';

type TrendRange = 24 | 168;

function visiblePoints(history: StarHistoryPoint[], hours: TrendRange) {
  const cutoff = Date.now() - hours * 60 * 60 * 1000;
  const sorted = [...history].sort((a, b) => Date.parse(a.capturedAt) - Date.parse(b.capturedAt));
  const before = [...sorted].reverse().find((point) => Date.parse(point.capturedAt) < cutoff);
  const within = sorted.filter((point) => Date.parse(point.capturedAt) >= cutoff);
  return before ? [before, ...within] : within;
}

export function TrendSparkline({ history, range }: { history: StarHistoryPoint[]; range: TrendRange }) {
  const { language } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const points = useMemo(() => visiblePoints(history, range), [history, range]);
  const delta = points.length > 1 ? points.at(-1)!.stars - points[0].stars : null;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || points.length < 2) return;
    const width = Math.max(96, canvas.clientWidth);
    const height = Math.max(34, canvas.clientHeight);
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    const context = canvas.getContext('2d');
    if (!context) return;
    context.scale(ratio, ratio);
    const values = points.map((point) => point.stars);
    const min = Math.min(...values);
    const max = Math.max(...values);
    const span = Math.max(1, max - min);
    const x = (index: number) => 3 + index * ((width - 6) / Math.max(1, points.length - 1));
    const y = (value: number) => height - 4 - ((value - min) / span) * (height - 10);
    const rising = values.at(-1)! >= values[0];
    const stroke = rising ? '#5aa86a' : '#d06c61';

    const gradient = context.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, rising ? 'rgba(90,168,106,.22)' : 'rgba(208,108,97,.2)');
    gradient.addColorStop(1, 'rgba(255,255,255,0)');
    context.beginPath();
    points.forEach((point, index) => {
      if (index === 0) context.moveTo(x(index), y(point.stars));
      else context.lineTo(x(index), y(point.stars));
    });
    context.lineTo(x(points.length - 1), height);
    context.lineTo(x(0), height);
    context.closePath();
    context.fillStyle = gradient;
    context.fill();

    context.beginPath();
    points.forEach((point, index) => {
      if (index === 0) context.moveTo(x(index), y(point.stars));
      else context.lineTo(x(index), y(point.stars));
    });
    context.strokeStyle = stroke;
    context.lineWidth = 2;
    context.lineCap = 'round';
    context.lineJoin = 'round';
    context.stroke();

    const lastX = x(points.length - 1);
    const lastY = y(points.at(-1)!.stars);
    context.beginPath();
    context.arc(lastX, lastY, 2.5, 0, Math.PI * 2);
    context.fillStyle = stroke;
    context.fill();
  }, [points]);

  if (points.length < 2 || delta === null) {
    return <span className="trend-pending"><i aria-hidden="true" />{language === 'zh' ? '积累中' : 'Collecting'}</span>;
  }

  const sign = delta > 0 ? '+' : '';
  const rangeLabel = range === 24 ? '24h' : '7d';
  const label = language === 'zh'
    ? `过去${range === 24 ? '24 小时' : '7 天'} Star 变化 ${sign}${delta}`
    : `Star change over ${rangeLabel}: ${sign}${delta}`;

  return (
    <span className={`trend-cell ${delta < 0 ? 'falling' : ''}`} aria-label={label} title={label}>
      <canvas ref={canvasRef} className="trend-canvas" aria-hidden="true" />
      <b>{sign}{delta} <small>/ {rangeLabel}</small></b>
    </span>
  );
}
