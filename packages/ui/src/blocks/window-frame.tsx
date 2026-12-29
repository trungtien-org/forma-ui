/**
 * @registry
 * name="window-frame"
 * type="block"
 * title="WindowFrame"
 * description="TUI and Neo-Brutal desktop window container with embedded header chrome, collapse/expand toggles, and status bar."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";

export interface WindowFrameProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  code?: string;
  statusText?: string;
}

export function WindowFrame({
  title = "FORMA.STUDIO — VIEWPORT",
  code = "WIN-01",
  statusText = "READY · 60FPS",
  children,
  className,
  ...props
}: WindowFrameProps) {
  const { playSound } = useForma();
  const [minimized, setMinimized] = React.useState(false);
  const [expanded, setExpanded] = React.useState(false);

  return (
    <section
      className={cn(
        "forma-frame flex flex-col overflow-hidden bg-[var(--forma-surface)]",
        expanded && "ring-2 ring-[var(--forma-accent)]",
        className,
      )}
      {...props}
    >
      <header className="forma-mono flex items-center justify-between gap-2 border-b border-[var(--forma-border)] bg-[var(--forma-fg)] px-3 py-1.5 text-[11px] font-bold text-[var(--forma-bg)]">
        <div className="flex items-center gap-2 min-w-0">
          <span className="bg-[var(--forma-accent)] px-1.5 py-0.5 text-[11px] text-[var(--forma-accent-fg)]">
            {code}
          </span>
          <span className="truncate uppercase tracking-[0.1em]">{title}</span>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            aria-label={minimized ? "Restore window" : "Minimize window"}
            onClick={() => {
              playSound("keyClick");
              setMinimized((m) => !m);
            }}
            className="cursor-pointer border border-current/40 px-1.5 py-0.25 text-[11px] hover:bg-[var(--forma-accent)] hover:text-[var(--forma-accent-fg)]"
          >
            {minimized ? "+" : "—"}
          </button>
          <button
            type="button"
            aria-label={expanded ? "Normal window size" : "Expand window"}
            onClick={() => {
              playSound("keyClick");
              setExpanded((e) => !e);
            }}
            className="cursor-pointer border border-current/40 px-1.5 py-0.25 text-[11px] hover:bg-[var(--forma-accent)] hover:text-[var(--forma-accent-fg)]"
          >
            {expanded ? "▣" : "□"}
          </button>
        </div>
      </header>

      {!minimized ? (
        <div className={cn("p-4", expanded && "py-6")}>
          {children ?? (
            <p className="text-xs text-[var(--forma-muted)] leading-relaxed">
              Modular TUI/Brutal window frame with zero drop-blur, razor-sharp borders, and instant collapse/expand controls.
            </p>
          )}
        </div>
      ) : null}

      <footer className="forma-mono flex items-center justify-between border-t border-[var(--forma-border-subtle)] bg-[var(--forma-surface-alt)] px-3 py-1 text-[11px] text-[var(--forma-muted)]">
        <span>{statusText}</span>
        <span>{minimized ? "COLLAPSED" : expanded ? "EXPANDED" : "NORMAL"}</span>
      </footer>
    </section>
  );
}
