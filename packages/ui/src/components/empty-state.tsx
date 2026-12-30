/**
 * @registry
 * name="empty-state"
 * type="ui"
 * title="EmptyState"
 * description="Minimalist grid-aligned empty state container with geometric mark, index code, concise copy, and action slot."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";

export interface EmptyStateProps extends React.HTMLAttributes<HTMLDivElement> {
  index?: string;
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
  secondaryAction?: React.ReactNode;
  align?: "center" | "left";
  compact?: boolean;
}

export function EmptyState({
  index = "00 / EMPTY",
  icon,
  title,
  description,
  action,
  secondaryAction,
  align = "center",
  compact = false,
  className,
  ...props
}: EmptyStateProps) {
  const { theme } = useForma();
  const isCentered = align === "center";

  const defaultMark = (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="square"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" />
      <line x1="3" y1="21" x2="21" y2="3" />
      <circle cx="12" cy="12" r="2" fill="currentColor" />
    </svg>
  );

  return (
    <div
      role="status"
      className={cn(
        "flex w-full min-w-0 flex-col gap-4 rounded-[var(--forma-radius)] bg-[var(--forma-surface)] text-[var(--forma-fg)]",
        compact ? "p-5" : "p-6 sm:p-10",
        isCentered ? "items-center text-center" : "items-start text-left",
        theme === "swiss" &&
          "border border-dashed border-[var(--forma-border-subtle)]",
        theme === "bauhaus" &&
          "border-2 border-[var(--forma-border)]",
        theme === "brutal" &&
          "border-[3px] border-dashed border-[var(--forma-border)] shadow-[4px_4px_0px_#000000]",
        theme === "tui" &&
          "border border-dashed border-[var(--forma-border)] bg-[var(--forma-bg)]",
        theme === "poster" &&
          "border-2 border-[var(--forma-border)] border-t-4 border-t-[var(--forma-secondary)]",
        className,
      )}
      {...props}
    >
      {index ? (
        <span
          className={cn(
            "forma-mono text-[11px] font-bold uppercase tracking-[0.12em]",
            theme === "tui" || theme === "brutal"
              ? "text-[var(--forma-accent)]"
              : "text-[var(--forma-muted)]",
            theme === "brutal" &&
              "bg-[var(--forma-accent)] px-2 py-0.5 text-[var(--forma-accent-fg)]",
          )}
        >
          {theme === "tui" ? `┌─[ ${index} ]─┐` : index}
        </span>
      ) : null}

      <div
        className={cn(
          "flex h-12 w-12 shrink-0 items-center justify-center",
          theme === "bauhaus" &&
            "border-2 border-[var(--forma-border)] bg-[var(--forma-tertiary)] text-[var(--forma-tertiary-fg)]",
          theme === "swiss" &&
            "border border-[var(--forma-border-subtle)] bg-[var(--forma-surface-alt)] text-[var(--forma-fg)]",
          theme === "brutal" &&
            "border-[3px] border-[var(--forma-border)] bg-[var(--forma-surface-alt)] text-[var(--forma-fg)]",
          theme === "tui" &&
            "border border-[var(--forma-accent)] text-[var(--forma-accent)]",
          theme === "poster" &&
            "border-2 border-[var(--forma-border)] bg-[var(--forma-accent)] text-[var(--forma-accent-fg)]",
        )}
      >
        {icon ?? defaultMark}
      </div>

      <div
        className={cn(
          "flex flex-col gap-1.5 min-w-0",
          isCentered ? "items-center" : "items-start",
        )}
      >
        <h3
          className={cn(
            "forma-display text-lg font-bold leading-snug text-[var(--forma-fg)]",
            theme === "poster" && "uppercase tracking-[0.02em]",
          )}
        >
          {title}
        </h3>
        {description ? (
          <p className="max-w-[44ch] text-sm leading-relaxed text-[var(--forma-muted)]">
            {description}
          </p>
        ) : null}
      </div>

      {action || secondaryAction ? (
        <div
          className={cn(
            "flex flex-wrap items-center gap-2 pt-1",
            isCentered ? "justify-center" : "justify-start",
          )}
        >
          {action}
          {secondaryAction}
        </div>
      ) : null}
    </div>
  );
}
