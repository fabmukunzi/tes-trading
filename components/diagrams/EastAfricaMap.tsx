"use client";

import { useI18n } from "@/i18n";
import { markets } from "@/data/home";
import { lakeVictoria, mapCities, mapCountries, mapRoutes } from "@/data/map";

const X0 = 26.5;
const Y0 = 5.2;
const S = 32;
const W = Math.round((42.8 - X0) * S);
const H = Math.round((Y0 + 12.2) * S);
const px = ([lon, lat]: [number, number]) => [(lon - X0) * S, (Y0 - lat) * S] as const;
const toPath = (pts: [number, number][], close = true) =>
  pts.map((p, i) => `${i ? "L" : "M"}${px(p).map((n) => n.toFixed(1)).join(",")}`).join(" ") + (close ? " Z" : "");

const phaseFill: Record<number, string> = { 1: "#D0312D", 2: "#4A4A4E", 3: "#2A2A2D" };
const BG = "#161617";

export function EastAfricaMap() {
  const { loc } = useI18n();
  const phaseOf = (id: string) => markets.find((m) => m.id === id)?.phase ?? 3;
  const [lx, ly] = px(lakeVictoria.at);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="East Africa: Rwanda, Uganda, Kenya, Tanzania, Burundi, DR Congo">
      {/* Countries */}
      {mapCountries.map((c) => {
        const phase = phaseOf(c.id);
        return (
          <path
            key={c.id}
            d={toPath(c.shape)}
            fill={phaseFill[phase]}
            stroke={phase === 3 ? "#6B6B70" : BG}
            strokeWidth={phase === 3 ? 1.25 : 2}
            strokeDasharray={phase === 3 ? "4 4" : undefined}
            strokeLinejoin="round"
          />
        );
      })}
      <ellipse cx={lx} cy={ly} rx={lakeVictoria.rx * S} ry={lakeVictoria.ry * S} fill={BG} />

      {/* Sea lanes from China */}
      {mapCities
        .filter((c) => c.kind === "port")
        .map((c) => {
          const [x, y] = px(c.at);
          return <path key={c.id} d={`M${W},${y + 46} Q${x + 60},${y + 34} ${x},${y}`} fill="none" stroke="#8A8A8F" strokeWidth="1.25" strokeDasharray="2 5" strokeLinecap="round" />;
        })}

      {/* Road corridors */}
      {mapRoutes.map((r) => (
        <path key={r.id} d={toPath(r.path, false)} fill="none" stroke="#FBF9F4" strokeWidth="2" strokeDasharray="6 5" strokeLinecap="round" strokeLinejoin="round" opacity="0.9" className="route-flow" />
      ))}

      {/* Country labels */}
      {mapCountries
        .filter((c) => c.id !== "rw")
        .map((c) => {
          const [x, y] = px(c.labelAt);
          return (
            <text key={c.id} x={x} y={y} textAnchor="middle" fontSize="11" fontWeight="600" letterSpacing="1.2" fill="#D9D9DC" opacity="0.85" style={{ textTransform: "uppercase" }}>
              {loc(c.label)}
            </text>
          );
        })}

      {/* Cities */}
      {mapCities.map((c) => {
        const [x, y] = px(c.at);
        const hub = c.kind === "hub";
        const dx = c.anchor === "start" ? 9 : -9;
        return (
          <g key={c.id}>
            {hub && (
              <circle cx={x} cy={y} r="9" fill="none" stroke="#FFFFFF" strokeWidth="2">
                <animate attributeName="r" values="7;16;7" dur="2.6s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.9;0;0.9" dur="2.6s" repeatCount="indefinite" />
              </circle>
            )}
            {c.kind === "port" ? (
              <rect x={x - 4.5} y={y - 4.5} width="9" height="9" rx="2" fill="#FBF9F4" stroke={BG} strokeWidth="2" />
            ) : (
              <circle cx={x} cy={y} r={hub ? 6 : 3.5} fill={hub ? "#FFFFFF" : "#FBF9F4"} stroke={hub ? "#161617" : BG} strokeWidth="2" />
            )}
            <text
              x={x + dx}
              y={y + (hub ? -11 : 4)}
              textAnchor={hub ? "middle" : c.anchor}
              fontSize={hub ? 14 : 11}
              fontWeight={hub ? 700 : 500}
              fill="#fff"
              stroke={BG}
              strokeWidth="3"
              paintOrder="stroke"
              strokeLinejoin="round"
              dx={hub ? 9 : 0}
            >
              {loc(c.name)}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
