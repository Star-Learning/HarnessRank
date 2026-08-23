'use client';

import { useLanguage } from '@/components/language-provider';

export function ScoreBreakdown({ items }: { items: Array<{ label: string; labelZh?: string; value: number; weight: string }> }) {
  const { language } = useLanguage();
  return <div className="score-breakdown">{items.map((item) => <div className="score-line" key={item.label}><span>{language === 'zh' ? item.labelZh || item.label : item.label}<small>{item.weight}</small></span><i><b style={{ width: `${item.value}%` }} /></i><strong>{item.value}</strong></div>)}</div>;
}
