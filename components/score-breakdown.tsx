export function ScoreBreakdown({ items }: { items: Array<{ label: string; value: number; weight: string }> }) {
  return <div className="score-breakdown">{items.map((item) => <div className="score-line" key={item.label}><span>{item.label}<small>{item.weight}</small></span><i><b style={{ width: `${item.value}%` }} /></i><strong>{item.value}</strong></div>)}</div>;
}
