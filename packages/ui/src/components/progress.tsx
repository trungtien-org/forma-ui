/**
 * @registry
 * name="progress"
 * type="ui"
 * title="Progress"
 * description="Calibrated Swiss/TUI progress gauge built on @base-ui/react/progress."
 * dependencies="@base-ui/react"
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { Progress as BaseProgress } from "@base-ui/react/progress";
import { cn } from "../lib/cn";

export interface ProgressProps
  extends React.ComponentPropsWithoutRef<typeof BaseProgress.Root> {
  label?: string;
  showPercent?: boolean;
  segmented?: boolean;
}

export function Progress({
  className,
  label,
  value = 0,
  max = 100,
  showPercent = true,
  segmented = false,
  ...props
}: ProgressProps) {
  const numericVal = typeof value === "number" ? value : 0;
  const pct = Math.max(0, Math.min(100, Math.round((numericVal / max) * 100)));

  return (
    <BaseProgress.Root
      value={numericVal}
      max={max}
      className={cn("flex flex-col gap-1.5 w-full", className)}
      {...props}
    >
      {label || showPercent ? (
        <div className="flex items-center justify-between text-xs">
          <BaseProgress.Label className="forma-mono font-semibold uppercase tracking-[0.08em] text-[var(--forma-fg)]">
            {label ?? "PROGRESS"}
          </BaseProgress.Label>
          {showPercent ? (
            <span className="forma-mono font-bold text-[var(--forma-accent)]">
              {pct}%
            </span>
          ) : null}
        </div>
      ) : null}
      <BaseProgress.Track className="relative h-3 w-full overflow-hidden border border-[var(--forma-border)] bg-[var(--forma-surface-alt)]">
        <BaseProgress.Indicator
          className="h-full bg-[var(--forma-accent)] transition-[width] duration-200"
          style={{ width: `${pct}%` }}
        />
        {segmented ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "repeating-linear-gradient(to right, transparent 0, transparent 9%, var(--forma-bg) 9%, var(--forma-bg) 10%)",
            }}
          />
        ) : null}
      </BaseProgress.Track>
    </BaseProgress.Root>
  );
}
