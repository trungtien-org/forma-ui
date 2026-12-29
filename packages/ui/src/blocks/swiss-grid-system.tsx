/**
 * @registry
 * name="swiss-grid-system"
 * type="block"
 * title="SwissGridSystem"
 * description="Josef Müller-Brockmann exposed 12-column mathematical grid system with coordinate rulers, DIN √2 aspect guides, and architectural index markers."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface SwissGridSystemProps
  extends React.HTMLAttributes<HTMLDivElement> {
  columns?: 4 | 6 | 12;
  showRuler?: boolean;
  showGuides?: boolean;
  showCaliper?: boolean;
  code?: string;
  sheetCode?: string;
}

export function SwissGridSystem({
  columns = 12,
  showRuler = true,
  showGuides = true,
  showCaliper = true,
  code = "GRID · 12-COL · DIN √2",
  sheetCode = "SHEET 01 / 05 · SWISS RASTER",
  className,
  children,
  ...props
}: SwissGridSystemProps) {
  const colIndices = Array.from({ length: columns }, (_, i) =>
    String(i + 1).padStart(2, "0"),
  );
  const caliperTicks = Array.from({ length: 12 }, (_, i) => i);

  return (
    <div
      className={cn(
        "forma-frame relative overflow-hidden bg-[var(--forma-surface)]",
        className,
      )}
      {...props}
    >
      {showRuler ? (
        <div className="border-b border-[var(--forma-border)] bg-[var(--forma-surface-alt)] px-3 py-1.5 flex items-center justify-between gap-2">
          <span className="forma-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--forma-fg)]">
            {code}
          </span>
          <div className="hidden sm:flex items-center gap-2 forma-mono text-[11px] text-[var(--forma-muted)]">
            {colIndices.map((idx) => (
              <span key={idx}>{idx}</span>
            ))}
          </div>
        </div>
      ) : null}

      <div className="relative p-4 sm:p-6">
        {showGuides ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 sm:inset-6 grid gap-3"
            style={{
              gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
            }}
          >
            {colIndices.map((idx) => (
              <div
                key={idx}
                className="h-full border-x border-dashed border-[var(--forma-grid-line)]"
              />
            ))}
          </div>
        ) : null}

        <div className="relative z-10 pr-2 sm:pr-4">{children}</div>

        {/* Architectural right-edge caliper ticks (inspired by Swiss drafting sheets) */}
        {showCaliper ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-4 right-0 hidden sm:flex flex-col justify-between items-end"
          >
            {caliperTicks.map((tick) => (
              <span
                key={tick}
                className={cn(
                  "block h-[1px]",
                  tick % 3 === 0
                    ? "w-3 bg-[var(--forma-accent)]"
                    : "w-1.5 bg-[var(--forma-border-subtle)]",
                )}
              />
            ))}
          </div>
        ) : null}
      </div>

      {showRuler ? (
        <div className="border-t border-[var(--forma-border-subtle)] bg-[var(--forma-surface-alt)] px-3 py-1 flex items-center justify-between gap-2 forma-mono text-[11px] uppercase tracking-[0.12em] text-[var(--forma-muted)]">
          <span>{sheetCode}</span>
          <span>UNIT: 4PX · BASELINE: 1.55</span>
        </div>
      ) : null}
    </div>
  );
}
