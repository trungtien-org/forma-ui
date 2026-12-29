/**
 * @registry
 * name="metric-specimen"
 * type="block"
 * title="MetricSpecimen"
 * description="Tabular Swiss KPI display with baseline rule, delta percentage badge, and crisp geometric SVG sparkline."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import { cn } from "../lib/cn";

export interface MetricSpecimenProps {
  index?: string;
  label: string;
  value: string;
  unit?: string;
  delta?: string;
  tone?: "up" | "down" | "neutral";
  series?: number[];
  className?: string;
}

export function MetricSpecimen({
  index,
  label,
  value,
  unit,
  delta,
  tone = "neutral",
  series = [22, 30, 26, 44, 39, 58, 52, 74, 68, 86],
  className,
}: MetricSpecimenProps) {
  const max = Math.max(...series, 1);
  const min = Math.min(...series, 0);
  const span = Math.max(1, max - min);
  const points = series
    .map((v, i) => {
      const x = (i / Math.max(1, series.length - 1)) * 120;
      const y = 28 - ((v - min) / span) * 24;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <div
      className={cn(
        "forma-frame flex flex-col justify-between gap-3 p-4 bg-[var(--forma-surface)]",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="forma-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--forma-muted)]">
          {index ? `${index} · ${label}` : label}
        </span>
        {delta ? (
          <span
            className={cn(
              "forma-mono px-1.5 py-0.5 text-[11px] font-bold",
              tone === "up" && "bg-[var(--forma-success)] text-white",
              tone === "down" && "bg-[var(--forma-danger)] text-white",
              tone === "neutral" &&
                "bg-[var(--forma-surface-alt)] text-[var(--forma-fg)]",
            )}
          >
            {delta}
          </span>
        ) : null}
      </div>

      <div className="flex items-baseline gap-1.5 forma-tabular">
        <span className="forma-display text-3xl font-bold tracking-[-0.03em] text-[var(--forma-fg)]">
          {value}
        </span>
        {unit ? (
          <span className="forma-mono text-xs text-[var(--forma-muted)] uppercase">
            {unit}
          </span>
        ) : null}
      </div>

      <svg
        viewBox="0 0 120 32"
        className="h-8 w-full overflow-visible border-t border-[var(--forma-border-subtle)] pt-1"
        aria-hidden="true"
      >
        <polyline
          fill="none"
          stroke="var(--forma-accent)"
          strokeWidth="2"
          strokeLinejoin="miter"
          points={points}
        />
      </svg>
    </div>
  );
}
