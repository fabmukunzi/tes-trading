/**
 * A QR-looking placeholder (deterministic pattern, not scannable).
 * Replace with the real WeChat QR image when available.
 */
export function QrPlaceholder({ size = 160, label }: { size?: number; label: string }) {
  const n = 21;
  const cells: boolean[] = [];
  let seed = 7;
  for (let i = 0; i < n * n; i++) {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    cells.push(seed % 100 < 46);
  }
  const inFinder = (x: number, y: number) => (x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9);
  const finders = [
    [0, 0],
    [n - 7, 0],
    [0, n - 7],
  ];
  return (
    <figure className="inline-block rounded-xl border border-ink-100 bg-white p-3 shadow-card">
      <svg viewBox={`0 0 ${n} ${n}`} width={size} height={size} role="img" aria-label={label} shapeRendering="crispEdges">
        {cells.map((on, i) => {
          const x = i % n;
          const y = Math.floor(i / n);
          return on && !inFinder(x, y) ? <rect key={i} x={x} y={y} width="1" height="1" fill="#111413" /> : null;
        })}
        {finders.map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <rect x={x} y={y} width="7" height="7" fill="#111413" />
            <rect x={x + 1} y={y + 1} width="5" height="5" fill="#fff" />
            <rect x={x + 2} y={y + 2} width="3" height="3" fill="#111413" />
          </g>
        ))}
        <rect x="8" y="8" width="5" height="5" fill="#fff" />
        <rect x="8.6" y="8.6" width="3.8" height="3.8" rx="0.8" fill="#D0312D" />
      </svg>
      <figcaption className="mt-2 text-center font-mono text-[10px] uppercase tracking-widest text-ink-400">{label}</figcaption>
    </figure>
  );
}
