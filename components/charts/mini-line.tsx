export function MiniLine({ values, color = "#16a34a" }: { values: number[]; color?: string }) {
  const h = 64, w = 240;
  if (!values.length) return <div className="h-16 text-xs text-zinc-500">No data</div>;
  const min = Math.min(...values), max = Math.max(...values);
  const points = values.map((v, i) => {
    const x = (i / Math.max(1, values.length - 1)) * w;
    const y = h - ((v - min) / Math.max(1, max - min || 1)) * (h - 4) - 2;
    return `${x},${y}`;
  }).join(" ");
  return <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-16"><polyline fill="none" stroke={color} strokeWidth="2" points={points}/></svg>;
}
