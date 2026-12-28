/**
 * @registry
 * name="data-ticker-bar"
 * type="block"
 * title="DataTickerBar"
 * description="Continuous kinetic telemetry and typographic marquee ribbon with hover-pause and tabular delta badges."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface TickerDatum {
  label: string;
  value: string;
  delta?: string;
  tone?: "up" | "down" | "neutral";
}

export interface DataTickerBarProps {
  items: TickerDatum[];
  durationSec?: number;
  inverted?: boolean;
  className?: string;
}

export function DataTickerBar({
  items,
  durationSec = 28,
  inverted = false,
  className,
}: DataTickerBarProps) {
  const doubled = [...items, ...items];

  return (
    <div
      className={cn(
        "relative overflow-hidden border-y-[var(--forma-border-width)] border-[var(--forma-border)] py-2 forma-mono text-xs",
        inverted
          ? "bg-[var(--forma-fg)] text-[var(--forma-bg)]"
          : "bg-[var(--forma-surface-alt)] text-[var(--forma-fg)]",
        className,
      )}
    >
      <div
        className="forma-animate-marquee items-center gap-8"
        style={
          {
            "--forma-marquee-duration": `${durationSec}s`,
          } as React.CSSProperties
        }
      >
        {doubled.map((item, idx) => (
          <div
            key={`${item.label}-${idx}`}
            className="inline-flex items-center gap-2 shrink-0"
          >
            <span className="opacity-65 uppercase tracking-[0.1em]">
              {item.label}
            </span>
            <span className="font-bold">{item.value}</span>
            {item.delta ? (
              <span
                className={cn(
                  "px-1 py-0.5 text-[10px] font-bold",
                  item.tone === "up" && "bg-[var(--forma-success)] text-white",
                  item.tone === "down" && "bg-[var(--forma-danger)] text-white",
                  (!item.tone || item.tone === "neutral") &&
                    "border border-current/40",
                )}
              >
                {item.delta}
              </span>
            ) : null}
            <span aria-hidden="true" className="opacity-35 pl-4">
              //
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
