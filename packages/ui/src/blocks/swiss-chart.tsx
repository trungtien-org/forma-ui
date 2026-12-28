/**
 * @registry
 * name="swiss-chart"
 * type="block"
 * title="SwissChart"
 * description="Swiss information-design SVG chart supporting bar, line, and area modes with crisp gridlines and interactive point readout."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";

export interface SwissChartDatum {
  label: string;
  value: number;
}

export type SwissChartType = "bar" | "line" | "area";

export interface SwissChartProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  unit?: string;
  data?: SwissChartDatum[];
  defaultType?: SwissChartType;
}

const DEFAULT_DATA: SwissChartDatum[] = [
  { label: "01", value: 42 },
  { label: "02", value: 68 },
  { label: "03", value: 54 },
  { label: "04", value: 89 },
  { label: "05", value: 76 },
  { label: "06", value: 94 },
  { label: "07", value: 82 },
  { label: "08", value: 100 },
];

export function SwissChart({
  title = "THROUGHPUT INDEX",
  unit = "req/ms",
  data = DEFAULT_DATA,
  defaultType = "bar",
  className,
  ...props
}: SwissChartProps) {
  const { playSound } = useForma();
  const [chartType, setChartType] = React.useState<SwissChartType>(defaultType);
  const [activeIdx, setActiveIdx] = React.useState<number>(data.length - 1);

  const maxVal = Math.max(10, ...data.map((d) => d.value));
  const W = 440;
  const H = 180;
  const padL = 34;
  const padR = 14;
  const padT = 14;
  const padB = 26;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const points = data.map((d, i) => {
    const x =
      padL +
      (data.length === 1 ? plotW / 2 : (i / (data.length - 1)) * plotW);
    const y = padT + plotH - (d.value / maxVal) * plotH;
    return { x, y, ...d };
  });

  const linePath = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(" ");
  const areaPath =
    points.length > 0
      ? `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${padT + plotH} L ${points[0].x.toFixed(1)} ${padT + plotH} Z`
      : "";

  const active = data[activeIdx] ?? data[0];

  return (
    <div
      className={cn("forma-frame flex flex-col bg-[var(--forma-surface)]", className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--forma-border)] bg-[var(--forma-surface-alt)] px-3 py-2">
        <div className="forma-mono flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em]">
          <span>{title}</span>
          {active ? (
            <span className="forma-tabular bg-[var(--forma-accent)] px-1.5 py-0.5 text-[10px] text-[var(--forma-accent-fg)]">
              [{active.label}] {active.value} {unit}
            </span>
          ) : null}
        </div>
        <div className="inline-flex border border-[var(--forma-border)] divide-x divide-[var(--forma-border)]">
          {(["bar", "line", "area"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => {
                playSound("keyClick");
                setChartType(t);
              }}
              className={cn(
                "forma-mono cursor-pointer px-2 py-0.5 text-[10px] font-bold uppercase",
                chartType === t
                  ? "bg-[var(--forma-fg)] text-[var(--forma-bg)]"
                  : "bg-[var(--forma-surface)] text-[var(--forma-fg)]",
              )}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="p-3">
        <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={title}>
          {[0, 0.25, 0.5, 0.75, 1].map((t) => {
            const y = padT + plotH * (1 - t);
            return (
              <g key={t}>
                <line
                  x1={padL}
                  x2={W - padR}
                  y1={y}
                  y2={y}
                  stroke="var(--forma-border-subtle)"
                  strokeDasharray={t === 0 ? undefined : "2 3"}
                />
                <text
                  x={padL - 6}
                  y={y + 3}
                  textAnchor="end"
                  fontSize="8"
                  fontFamily="var(--forma-font-mono)"
                  fill="var(--forma-muted)"
                >
                  {Math.round(maxVal * t)}
                </text>
              </g>
            );
          })}

          {chartType === "bar" ? (
            data.map((d, i) => {
              const slotW = plotW / data.length;
              const barW = Math.max(10, slotW * 0.62);
              const x = padL + i * slotW + (slotW - barW) / 2;
              const h = (d.value / maxVal) * plotH;
              const y = padT + plotH - h;
              const isAct = i === activeIdx;
              return (
                <g
                  key={d.label}
                  className="cursor-pointer"
                  onMouseEnter={() => setActiveIdx(i)}
                  onClick={() => setActiveIdx(i)}
                >
                  <rect
                    x={x}
                    y={y}
                    width={barW}
                    height={h}
                    fill={isAct ? "var(--forma-accent)" : "var(--forma-fg)"}
                  />
                  <text
                    x={x + barW / 2}
                    y={H - 8}
                    textAnchor="middle"
                    fontSize="8.5"
                    fontWeight={isAct ? "700" : "500"}
                    fontFamily="var(--forma-font-mono)"
                    fill={isAct ? "var(--forma-accent)" : "var(--forma-muted)"}
                  >
                    {d.label}
                  </text>
                </g>
              );
            })
          ) : (
            <>
              {chartType === "area" ? (
                <path
                  d={areaPath}
                  fill="var(--forma-accent)"
                  fillOpacity="0.16"
                />
              ) : null}
              <path
                d={linePath}
                fill="none"
                stroke="var(--forma-accent)"
                strokeWidth="2.5"
              />
              {points.map((p, i) => {
                const isAct = i === activeIdx;
                return (
                  <g
                    key={p.label}
                    className="cursor-pointer"
                    onMouseEnter={() => setActiveIdx(i)}
                    onClick={() => setActiveIdx(i)}
                  >
                    <rect
                      x={p.x - (isAct ? 4.5 : 3)}
                      y={p.y - (isAct ? 4.5 : 3)}
                      width={isAct ? 9 : 6}
                      height={isAct ? 9 : 6}
                      fill={isAct ? "var(--forma-accent)" : "var(--forma-fg)"}
                      stroke="var(--forma-surface)"
                      strokeWidth="1.5"
                    />
                    <text
                      x={p.x}
                      y={H - 8}
                      textAnchor="middle"
                      fontSize="8.5"
                      fontFamily="var(--forma-font-mono)"
                      fill={isAct ? "var(--forma-accent)" : "var(--forma-muted)"}
                    >
                      {p.label}
                    </text>
                  </g>
                );
              })}
            </>
          )}
        </svg>
      </div>
    </div>
  );
}
