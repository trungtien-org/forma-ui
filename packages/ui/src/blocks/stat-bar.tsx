/**
 * @registry
 * name="stat-bar"
 * type="block"
 * title="StatBar"
 * description="Multi-segment Swiss architectural proportion bar with tabular percentage legend and bold numeric summary."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface StatBarSegment {
  id: string;
  label: string;
  value: number;
  tone?: "accent" | "secondary" | "tertiary" | "success" | "muted";
}

export interface StatBarProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  unit?: string;
  segments?: StatBarSegment[];
}

const DEFAULT_SEGMENTS: StatBarSegment[] = [
  { id: "ui", label: "BASE UI", value: 53, tone: "accent" },
  { id: "blocks", label: "BLOCKS", value: 48, tone: "secondary" },
  { id: "base", label: "FOUNDATION", value: 3, tone: "tertiary" },
];

export function StatBar({
  title = "REGISTRY ALLOCATION",
  unit = "ITEMS",
  segments = DEFAULT_SEGMENTS,
  className,
  ...props
}: StatBarProps) {
  const total = Math.max(
    1,
    segments.reduce((acc, s) => acc + s.value, 0),
  );

  const toneBg = (tone?: StatBarSegment["tone"]) => {
    switch (tone) {
      case "accent":
        return "bg-[var(--forma-accent)]";
      case "secondary":
        return "bg-[var(--forma-secondary)]";
      case "tertiary":
        return "bg-[var(--forma-tertiary)]";
      case "success":
        return "bg-[var(--forma-success)]";
      default:
        return "bg-[var(--forma-muted)]";
    }
  };

  return (
    <div
      className={cn("forma-frame flex flex-col gap-3 bg-[var(--forma-surface)] p-4", className)}
      {...props}
    >
      <div className="forma-mono flex items-baseline justify-between gap-2">
        <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--forma-muted)]">
          {title}
        </span>
        <span className="forma-tabular text-sm font-bold text-[var(--forma-fg)]">
          {total} {unit}
        </span>
      </div>

      <div className="flex h-4 w-full overflow-hidden border border-[var(--forma-border)]">
        {segments.map((seg) => (
          <div
            key={seg.id}
            style={{ width: `${(seg.value / total) * 100}%` }}
            title={`${seg.label}: ${seg.value}`}
            className={cn("h-full border-r border-[var(--forma-border)] last:border-r-0", toneBg(seg.tone))}
          />
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
        {segments.map((seg) => {
          const pct = Math.round((seg.value / total) * 100);
          return (
            <div key={seg.id} className="forma-mono flex items-center gap-1.5 text-[11px]">
              <span className={cn("h-2.5 w-2.5 border border-[var(--forma-border)]", toneBg(seg.tone))} />
              <span className="font-semibold text-[var(--forma-fg)]">{seg.label}</span>
              <span className="forma-tabular text-[var(--forma-muted)]">
                {seg.value} ({pct}%)
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
