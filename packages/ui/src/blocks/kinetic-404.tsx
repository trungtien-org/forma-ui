/**
 * @registry
 * name="kinetic-404"
 * type="block"
 * title="Kinetic404"
 * description="Interactive Swiss exhibition 404 screen powered by a live Solari SplitFlapBoard, diagnostic codes, and route recovery triggers."
 * dependencies=""
 * registryDependencies="forma-provider, split-flap-board"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { SplitFlapBoard } from "./split-flap-board";

export interface Kinetic404Props extends React.HTMLAttributes<HTMLDivElement> {
  onGoHome?: () => void;
}

const MESSAGES = [
  ["■ ERR 404  MISSING", "● ROUTE NOT FOUND "],
  ["▲ CHECK GRID INDEX", "◆ RETURN TO INDEX "],
  ["■ ZURICH  PLATFORM", "● TRACK 00 CLOSED "],
];

export function Kinetic404({
  onGoHome,
  className,
  ...props
}: Kinetic404Props) {
  const [msgIdx, setMsgIdx] = React.useState(0);

  return (
    <div
      className={cn(
        "forma-frame flex flex-col gap-5 bg-[var(--forma-surface)] p-6",
        className,
      )}
      {...props}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[var(--forma-border)] pb-4">
        <div className="forma-display forma-tabular text-6xl sm:text-7xl font-bold leading-none text-[var(--forma-accent)]">
          404
        </div>
        <div className="forma-mono text-right text-xs text-[var(--forma-muted)]">
          <div className="font-bold text-[var(--forma-fg)]">HTTP / NOT FOUND</div>
          <div>COORDINATE OUTSIDE 12-COL RASTER</div>
        </div>
      </div>

      <SplitFlapBoard
        lines={MESSAGES[msgIdx % MESSAGES.length]}
        columns={18}
        rows={2}
        size="sm"
        header="STATION DISPATCH · ERROR BOARD"
      />

      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setMsgIdx((i) => i + 1)}
          className="forma-interactive forma-mono bg-[var(--forma-surface-alt)] px-3 py-2 text-xs font-bold uppercase text-[var(--forma-fg)]"
        >
          ↻ FLIP DIAGNOSTIC
        </button>
        <button
          type="button"
          onClick={onGoHome}
          className="forma-interactive forma-mono bg-[var(--forma-accent)] px-4 py-2 text-xs font-bold uppercase text-[var(--forma-accent-fg)]"
        >
          ← RETURN TO INDEX
        </button>
      </div>
    </div>
  );
}
