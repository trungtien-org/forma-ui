/**
 * @registry
 * name="uptime-heatmap"
 * type="block"
 * title="UptimeHeatmap"
 * description="90-day crisp geometric operational availability matrix with hover/focus day inspection and SLA percentage readout."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";

export type UptimeLevel = "up" | "degraded" | "outage" | "maintenance";

export interface UptimeDay {
  date: string;
  uptime: number;
  level: UptimeLevel;
  note?: string;
}

export interface UptimeHeatmapProps extends React.HTMLAttributes<HTMLDivElement> {
  service?: string;
  days?: UptimeDay[];
}

function generateDefault90Days(): UptimeDay[] {
  const out: UptimeDay[] = [];
  for (let i = 89; i >= 0; i--) {
    const dayNum = 90 - i;
    const isDegraded = dayNum === 23 || dayNum === 64;
    const isOutage = dayNum === 41;
    const level: UptimeLevel = isOutage
      ? "outage"
      : isDegraded
        ? "degraded"
        : "up";
    out.push({
      date: `DAY-${String(dayNum).padStart(2, "0")}`,
      uptime: isOutage ? 98.4 : isDegraded ? 99.62 : 100,
      level,
      note: isOutage
        ? "14m routing failover (EU-Central)"
        : isDegraded
          ? "Elevated p99 latency spike"
          : "All checks nominal",
    });
  }
  return out;
}

export function UptimeHeatmap({
  service = "FORMA REGISTRY EDGE · 90 DAYS",
  days,
  className,
  ...props
}: UptimeHeatmapProps) {
  const data = React.useMemo(() => days ?? generateDefault90Days(), [days]);
  const [active, setActive] = React.useState<UptimeDay | null>(
    data[data.length - 1] ?? null,
  );

  const avg = React.useMemo(() => {
    if (data.length === 0) return 100;
    const sum = data.reduce((acc, d) => acc + d.uptime, 0);
    return sum / data.length;
  }, [data]);

  const cellClass = (level: UptimeLevel) => {
    switch (level) {
      case "outage":
        return "bg-[var(--forma-danger)]";
      case "degraded":
        return "bg-[var(--forma-warning)]";
      case "maintenance":
        return "bg-[var(--forma-info)]";
      default:
        return "bg-[var(--forma-success)]";
    }
  };

  return (
    <div
      className={cn("forma-frame flex flex-col gap-3 bg-[var(--forma-surface)] p-4", className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--forma-border-subtle)] pb-2">
        <span className="forma-mono text-xs font-bold uppercase tracking-[0.1em] text-[var(--forma-fg)]">
          {service}
        </span>
        <span className="forma-mono forma-tabular bg-[var(--forma-success)] px-2 py-0.5 text-[11px] font-bold text-white">
          {avg.toFixed(3)}% SLA
        </span>
      </div>

      <div
        className="grid gap-[3px]"
        style={{ gridTemplateColumns: "repeat(30, minmax(0, 1fr))" }}
        role="list"
        aria-label="90-day uptime grid"
      >
        {data.map((day) => {
          const isSelected = active?.date === day.date;
          return (
            <button
              key={day.date}
              type="button"
              onMouseEnter={() => setActive(day)}
              onFocus={() => setActive(day)}
              onClick={() => setActive(day)}
              aria-label={`${day.date}: ${day.uptime}% (${day.level})`}
              className={cn(
                "h-4 w-full cursor-pointer transition-transform",
                cellClass(day.level),
                isSelected && "ring-2 ring-[var(--forma-fg)] scale-110 z-10",
              )}
            />
          );
        })}
      </div>

      {active ? (
        <div className="forma-mono flex flex-wrap items-center justify-between gap-2 border-t border-[var(--forma-border-subtle)] pt-2 text-[11px]">
          <span>
            <strong>{active.date}</strong> ·{" "}
            <span className="forma-tabular font-bold text-[var(--forma-accent)]">
              {active.uptime.toFixed(2)}%
            </span>
          </span>
          <span className="text-[var(--forma-muted)]">{active.note}</span>
        </div>
      ) : null}
    </div>
  );
}
