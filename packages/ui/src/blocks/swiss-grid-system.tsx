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
  code?: string;
}

export function SwissGridSystem({
  columns = 12,
  showRuler = true,
  showGuides = true,
  code = "GRID · 12-COL · DIN √2",
  className,
  children,
  ...props
}: SwissGridSystemProps) {
  const colIndices = Array.from({ length: columns }, (_, i) =>
    String(i + 1).padStart(2, "0"),
  );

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
          <span className="forma-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--forma-fg)]">
            {code}
          </span>
          <div className="hidden sm:flex items-center gap-2 forma-mono text-[10px] text-[var(--forma-muted)]">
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

        <div className="relative z-10">{children}</div>
      </div>
    </div>
  );
}
