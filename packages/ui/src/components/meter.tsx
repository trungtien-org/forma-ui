/**
 * @registry
 * name="meter"
 * type="ui"
 * title="GridMeter"
 * description="Segmented grid-calibrated meter with automatic low/mid/high semantic thresholds, native meter ARIA semantics, and tabular-nums telemetry."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";

export interface GridMeterThreshold {
  low: number;
  high: number;
}

export interface GridMeterProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number;
  min?: number;
  max?: number;
  segments?: number;
  thresholds?: GridMeterThreshold;
  invertThresholds?: boolean;
  label?: string;
  unit?: string;
  showValue?: boolean;
  showScale?: boolean;
  size?: "sm" | "md";
}

export function GridMeter({
  value,
  min = 0,
  max = 100,
  segments = 12,
  thresholds = { low: 60, high: 85 },
  invertThresholds = false,
  label,
  unit = "%",
  showValue = true,
  showScale = false,
  size = "md",
  className,
  ...props
}: GridMeterProps) {
  const { theme } = useForma();
  const safeMax = max <= min ? min + 1 : max;
  const clamped = Math.min(safeMax, Math.max(min, value));
  const pct = ((clamped - min) / (safeMax - min)) * 100;
  const totalSegments = Math.max(2, Math.round(segments));
  const filledCount = Math.round((pct / 100) * totalSegments);

  let tone: "success" | "warning" | "danger" = "success";
  let statusText = "OK";
  if (!invertThresholds) {
    if (clamped >= thresholds.high) {
      tone = "danger";
      statusText = "HIGH";
    } else if (clamped > thresholds.low) {
      tone = "warning";
      statusText = "WARN";
    } else {
      tone = "success";
      statusText = "OK";
    }
  } else {
    if (clamped <= thresholds.low) {
      tone = "danger";
      statusText = "LOW";
    } else if (clamped < thresholds.high) {
      tone = "warning";
      statusText = "WARN";
    } else {
      tone = "success";
      statusText = "OK";
    }
  }

  const toneColor =
    tone === "danger"
      ? "var(--forma-danger)"
      : tone === "warning"
        ? "var(--forma-warning)"
        : "var(--forma-success)";

  const mid = min + (safeMax - min) / 2;

  return (
    <div className={cn("flex w-full min-w-0 flex-col gap-1.5", className)} {...props}>
      {label || showValue ? (
        <div className="flex items-baseline justify-between gap-2">
          <span className="forma-mono truncate text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--forma-fg)]">
            {label}
          </span>
          {showValue ? (
            <span className="forma-mono forma-tabular flex shrink-0 items-baseline gap-1.5 text-xs font-bold">
              {tone !== "success" ? (
                <span
                  className="text-[10px] font-bold uppercase tracking-[0.08em]"
                  style={{ color: toneColor }}
                >
                  {statusText}
                </span>
              ) : null}
              <span className="text-[var(--forma-fg)]">
                {clamped}
                {unit}
              </span>
            </span>
          ) : null}
        </div>
      ) : null}

      {theme === "tui" ? (
        <div
          role="meter"
          aria-label={label ?? "Meter"}
          aria-valuenow={clamped}
          aria-valuemin={min}
          aria-valuemax={safeMax}
          aria-valuetext={`${clamped}${unit} (${statusText})`}
          className="forma-mono flex w-full items-center gap-0.5 text-xs leading-none"
        >
          <span className="text-[var(--forma-muted)]">[</span>
          <div
            className="grid flex-1 gap-[2px]"
            style={{
              gridTemplateColumns: `repeat(${totalSegments}, minmax(0, 1fr))`,
            }}
          >
            {Array.from({ length: totalSegments }).map((_, idx) => {
              const active = idx < filledCount;
              return (
                <span
                  key={idx}
                  aria-hidden="true"
                  className={cn(
                    "block",
                    size === "sm" ? "h-2.5" : "h-3.5",
                  )}
                  style={{
                    backgroundColor: active ? toneColor : "var(--forma-border-subtle)",
                  }}
                />
              );
            })}
          </div>
          <span className="text-[var(--forma-muted)]">]</span>
        </div>
      ) : (
        <div
          role="meter"
          aria-label={label ?? "Meter"}
          aria-valuenow={clamped}
          aria-valuemin={min}
          aria-valuemax={safeMax}
          aria-valuetext={`${clamped}${unit} (${statusText})`}
          className={cn(
            "grid w-full",
            size === "sm" ? "gap-[2px]" : "gap-1",
            theme === "brutal" &&
              "border-[3px] border-[var(--forma-border)] bg-[var(--forma-surface)] p-1 shadow-[3px_3px_0px_#000000]",
            theme === "bauhaus" &&
              "border-2 border-[var(--forma-border)] bg-[var(--forma-surface)] p-0.5",
          )}
          style={{
            gridTemplateColumns: `repeat(${totalSegments}, minmax(0, 1fr))`,
          }}
        >
          {Array.from({ length: totalSegments }).map((_, idx) => {
            const active = idx < filledCount;
            return (
              <span
                key={idx}
                aria-hidden="true"
                className={cn(
                  "block transition-colors duration-[var(--forma-dur-fast)] ease-[var(--forma-ease-out)]",
                  size === "sm" ? "h-2.5" : theme === "poster" ? "h-4" : "h-3.5",
                  theme === "swiss" && "border border-[var(--forma-border-subtle)]",
                )}
                style={{
                  backgroundColor: active
                    ? toneColor
                    : "var(--forma-surface-alt)",
                }}
              />
            );
          })}
        </div>
      )}

      {showScale ? (
        <div className="forma-mono forma-tabular flex items-center justify-between text-[10px] font-semibold text-[var(--forma-muted)]">
          <span>
            {min}
            {unit}
          </span>
          <span>
            {Number.isInteger(mid) ? mid : mid.toFixed(1)}
            {unit}
          </span>
          <span>
            {safeMax}
            {unit}
          </span>
        </div>
      ) : null}
    </div>
  );
}
