/**
 * @registry
 * name="leaderboard"
 * type="block"
 * title="Leaderboard"
 * description="Ranked Swiss index standings table with geometric rank badges, delta indicators, and proportional magnitude tracks."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface LeaderboardEntry {
  id: string;
  name: string;
  meta: string;
  score: number;
  delta?: string;
}

export interface LeaderboardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  unit?: string;
  entries?: LeaderboardEntry[];
}

const DEFAULT_ENTRIES: LeaderboardEntry[] = [
  { id: "1", name: "ZÜRICH-EDGE-01", meta: "EU-CENTRAL", score: 99.4, delta: "+0.8%" },
  { id: "2", name: "SAIGON-CORE-02", meta: "AP-SOUTH", score: 97.1, delta: "+1.4%" },
  { id: "3", name: "BASEL-GRID-03", meta: "EU-WEST", score: 94.8, delta: "+0.2%" },
  { id: "4", name: "TOKYO-MESH-04", meta: "AP-EAST", score: 91.2, delta: "-0.3%" },
];

export function Leaderboard({
  title = "PERFORMANCE INDEX · RANKING",
  unit = "PTS",
  entries = DEFAULT_ENTRIES,
  className,
  ...props
}: LeaderboardProps) {
  const max = Math.max(1, ...entries.map((e) => e.score));

  return (
    <div
      className={cn("forma-frame bg-[var(--forma-surface)]", className)}
      {...props}
    >
      <div className="forma-mono flex items-center justify-between border-b border-[var(--forma-border)] bg-[var(--forma-surface-alt)] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.12em]">
        <span>{title}</span>
        <span className="text-[var(--forma-muted)]">TOP {entries.length}</span>
      </div>

      <ol className="divide-y divide-[var(--forma-border-subtle)]">
        {entries.map((entry, idx) => {
          const pct = Math.round((entry.score / max) * 100);
          const isNeg = entry.delta?.startsWith("-");
          return (
            <li
              key={entry.id}
              className="flex flex-col gap-1.5 px-4 py-3"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={cn(
                      "forma-mono forma-tabular flex h-6 w-6 shrink-0 items-center justify-center border border-[var(--forma-border)] text-[11px] font-bold",
                      idx === 0
                        ? "bg-[var(--forma-accent)] text-[var(--forma-accent-fg)]"
                        : "bg-[var(--forma-surface-alt)] text-[var(--forma-fg)]",
                    )}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <div className="forma-mono truncate text-xs font-bold text-[var(--forma-fg)]">
                      {entry.name}
                    </div>
                    <div className="forma-mono text-[11px] text-[var(--forma-muted)]">
                      {entry.meta}
                    </div>
                  </div>
                </div>
                <div className="forma-mono forma-tabular flex items-baseline gap-2 shrink-0">
                  {entry.delta ? (
                    <span
                      className={cn(
                        "text-[11px] font-bold",
                        isNeg
                          ? "text-[var(--forma-danger)]"
                          : "text-[var(--forma-success)]",
                      )}
                    >
                      {entry.delta}
                    </span>
                  ) : null}
                  <span className="text-sm font-bold text-[var(--forma-fg)]">
                    {entry.score}
                  </span>
                  <span className="text-[11px] text-[var(--forma-muted)]">{unit}</span>
                </div>
              </div>
              <div className="h-1.5 w-full bg-[var(--forma-surface-alt)]">
                <div
                  className={cn(
                    "h-full",
                    idx === 0 ? "bg-[var(--forma-accent)]" : "bg-[var(--forma-fg)]",
                  )}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
