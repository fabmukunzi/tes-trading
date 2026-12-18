"use client";

import { useState } from "react";
import { useI18n } from "@/i18n";
import { monthlySales } from "@/data/portal";

const W = 640;
const H = 260;
const M = { top: 24, right: 8, bottom: 30, left: 34 };
const INK = "#3F3F43";
const ACTIVE = "#D0312D";

/** Single-series monthly bar chart with hover/focus tooltip and a table view. */
export function SalesChart() {
  const { t, loc } = useI18n();
  const [active, setActive] = useState<number | null>(null);
  const [view, setView] = useState<"chart" | "table">("chart");
  const c = t.portal.chart;

  const max = Math.ceil(Math.max(...monthlySales.map((d) => d.revenueRwfM)) / 10) * 10;
  const ticks = Array.from({ length: max / 10 + 1 }, (_, i) => i * 10);
  const innerW = W - M.left - M.right;
  const innerH = H - M.top - M.bottom;
  const band = innerW / monthlySales.length;
  const barW = Math.min(44, band * 0.5);
  const y = (v: number) => M.top + innerH - (v / max) * innerH;
  const last = monthlySales.length - 1;
  const hovered = active !== null ? monthlySales[active] : null;

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-ink-950">{c.title}</h3>
          <p className="text-sm text-ink-500">{c.sub}</p>
        </div>
        <div role="group" className="inline-flex rounded-lg border border-ink-200 p-0.5 text-xs font-semibold">
          {(["chart", "table"] as const).map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setView(v)}
              aria-pressed={view === v}
              className={`rounded-md px-2.5 py-1 transition ${view === v ? "bg-forest-900 text-white" : "text-ink-500 hover:text-ink-900"}`}
            >
              {c[v]}
            </button>
          ))}
        </div>
      </div>

      {view === "table" ? (
        <table className="mt-4 w-full text-sm">
          <thead>
            <tr className="border-b border-ink-100 text-left text-xs text-ink-500">
              <th className="py-2 font-medium">{c.month}</th>
              <th className="py-2 text-right font-medium">{c.revenue}</th>
              <th className="py-2 text-right font-medium">{c.unitsCol}</th>
            </tr>
          </thead>
          <tbody>
            {monthlySales.map((d) => (
              <tr key={d.month.en} className="border-b border-ink-100 last:border-0">
                <td className="py-2 text-ink-800">{loc(d.month)}</td>
                <td className="py-2 text-right tabular-nums text-ink-900">{d.revenueRwfM.toFixed(1)}</td>
                <td className="py-2 text-right tabular-nums text-ink-900">{d.units.toLocaleString("en-US")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="relative mt-4" onMouseLeave={() => setActive(null)}>
          <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={`${c.title}. ${c.sub}`}>
            {ticks.map((v) => (
              <g key={v}>
                <line x1={M.left} x2={W - M.right} y1={y(v)} y2={y(v)} stroke={v === 0 ? "#C2C7C4" : "#F0F2F1"} strokeWidth="1" />
                <text x={M.left - 8} y={y(v) + 4} textAnchor="end" fontSize="11" fill="#737B77">
                  {v}
                </text>
              </g>
            ))}
            {monthlySales.map((d, i) => {
              const cx = M.left + band * i + band / 2;
              const x = cx - barW / 2;
              const top = y(d.revenueRwfM);
              const base = y(0);
              const r = 4;
              return (
                <g
                  key={d.month.en}
                  tabIndex={0}
                  role="img"
                  aria-label={`${loc(d.month)}: RWF ${d.revenueRwfM.toFixed(1)}M, ${d.units} ${c.units}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onBlur={() => setActive(null)}
                  className="cursor-default outline-none"
                >
                  {/* Hit target wider than the mark */}
                  <rect x={cx - band / 2} y={M.top} width={band} height={innerH + M.bottom} fill="transparent" />
                  <path
                    d={`M${x},${base} V${top + r} Q${x},${top} ${x + r},${top} H${x + barW - r} Q${x + barW},${top} ${x + barW},${top + r} V${base} Z`}
                    fill={active === i ? ACTIVE : INK}
                    className="transition-[fill] duration-150"
                  />
                  {i === last && active === null && (
                    <text x={cx} y={top - 8} textAnchor="middle" fontSize="12" fontWeight="600" fill="#111413">
                      {d.revenueRwfM.toFixed(1)}
                    </text>
                  )}
                  <text x={cx} y={H - 9} textAnchor="middle" fontSize="12" fill={active === i ? "#111413" : "#565E5A"} fontWeight={active === i ? 600 : 400}>
                    {loc(d.month)}
                  </text>
                </g>
              );
            })}
          </svg>
          {hovered && active !== null && (
            <div
              className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full rounded-lg bg-forest-900 px-3 py-2 text-xs text-white shadow-lift"
              style={{
                left: `${((M.left + band * active + band / 2) / W) * 100}%`,
                top: `calc(${(y(hovered.revenueRwfM) / H) * 100}% - 8px)`,
              }}
            >
              <p className="font-semibold">{loc(hovered.month)}</p>
              <p className="mt-0.5 whitespace-nowrap tabular-nums">RWF {hovered.revenueRwfM.toFixed(1)}M</p>
              <p className="whitespace-nowrap tabular-nums text-ink-300">
                {hovered.units.toLocaleString("en-US")} {c.units}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
