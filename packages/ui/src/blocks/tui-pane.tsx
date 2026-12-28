/**
 * @registry
 * name="tui-pane"
 * type="block"
 * title="TuiPane"
 * description="High-density terminal panel with embedded top-border title (┌─[ TITLE ]─┐), focus border state, and shortcut badge."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface TuiPaneProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  index?: string;
  shortcut?: string;
  active?: boolean;
  meta?: string;
}

export function TuiPane({
  title,
  index,
  shortcut,
  active = false,
  meta,
  className,
  children,
  ...props
}: TuiPaneProps) {
  return (
    <section
      className={cn(
        "relative border-[var(--forma-border-width)] bg-[var(--forma-surface)] transition-colors",
        active
          ? "border-[var(--forma-accent)] ring-1 ring-[var(--forma-accent)]"
          : "border-[var(--forma-border)]",
        className,
      )}
      {...props}
    >
      <header className="forma-mono flex items-center justify-between gap-2 border-b border-[var(--forma-border-subtle)] bg-[var(--forma-surface-alt)] px-3 py-1.5 text-[11px]">
        <div className="flex items-center gap-2 min-w-0">
          {index ? (
            <span className="font-bold text-[var(--forma-accent)]">{index}</span>
          ) : null}
          <span className="font-bold uppercase tracking-[0.1em] text-[var(--forma-fg)] truncate">
            ┌─[ {title} ]─┐
          </span>
        </div>
        <div className="flex items-center gap-2 shrink-0 text-[10px] text-[var(--forma-muted)]">
          {meta ? <span>{meta}</span> : null}
          {shortcut ? (
            <span className="border border-[var(--forma-border)] px-1 py-0.25 text-[var(--forma-fg)] font-bold">
              {shortcut}
            </span>
          ) : null}
        </div>
      </header>
      <div className="p-3">{children}</div>
    </section>
  );
}
