/**
 * @registry
 * name="tui-status-bar"
 * type="block"
 * title="TuiStatusBar"
 * description="Persistent Ratatui/Lazygit-style terminal control bar with mode pill, pane breadcrumb, contextual keyboard hints, and live telemetry."
 * dependencies=""
 * registryDependencies="forma-provider, kbd"
 */
import { cn } from "../lib/cn";
import { Kbd } from "../components/kbd";

export interface TuiKeyHint {
  keys: string;
  label: string;
}

export interface TuiStatusBarProps {
  modeLabel?: string;
  context?: string;
  hints?: TuiKeyHint[];
  rightTelemetry?: string;
  className?: string;
}

const DEFAULT_HINTS: TuiKeyHint[] = [
  { keys: "⌘K", label: "Palette" },
  { keys: "J/K", label: "Move" },
  { keys: "/", label: "Filter" },
  { keys: "G", label: "Grid" },
];

export function TuiStatusBar({
  modeLabel = "NORMAL",
  context = "forma-ui :: main",
  hints = DEFAULT_HINTS,
  rightTelemetry = "UTF-8 · 60FPS",
  className,
}: TuiStatusBarProps) {
  return (
    <div
      className={cn(
        "forma-frame forma-mono flex flex-wrap items-center justify-between gap-2 bg-[var(--forma-surface-alt)] px-3 py-1.5 text-[11px]",
        className,
      )}
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <span className="bg-[var(--forma-accent)] text-[var(--forma-accent-fg)] px-2 py-0.5 font-bold uppercase tracking-[0.1em] shrink-0">
          {modeLabel}
        </span>
        <span className="font-semibold text-[var(--forma-fg)] truncate">
          {context}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-3 text-[var(--forma-muted)]">
        {hints.map((hint) => (
          <span key={hint.keys} className="inline-flex items-center gap-1">
            <Kbd>{hint.keys}</Kbd>
            <span>{hint.label}</span>
          </span>
        ))}
        {rightTelemetry ? (
          <span className="hidden md:inline-block border-l border-[var(--forma-border-subtle)] pl-3 text-[var(--forma-fg)] font-semibold">
            {rightTelemetry}
          </span>
        ) : null}
      </div>
    </div>
  );
}
