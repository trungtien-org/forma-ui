/**
 * @registry
 * name="callout"
 * type="ui"
 * title="IndexCallout"
 * description="Swiss editorial indexed callout block (e.g. 01 / NOTE) with semantic tones, max 2-layer hairline framing, and optional action slot."
 * dependencies="class-variance-authority"
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";

export type IndexCalloutTone =
  | "neutral"
  | "info"
  | "success"
  | "warning"
  | "danger"
  | "accent";

export interface IndexCalloutProps extends React.HTMLAttributes<HTMLElement> {
  index?: string;
  tag?: string;
  title?: string;
  tone?: IndexCalloutTone;
  action?: React.ReactNode;
  compact?: boolean;
}

const calloutVariants = cva(
  "relative flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 rounded-[var(--forma-radius)] bg-[var(--forma-surface-alt)] text-[var(--forma-fg)] border border-[var(--forma-border-subtle)]",
  {
    variants: {
      tone: {
        neutral: "border-l-[3px] border-l-[var(--forma-border)]",
        info: "border-l-[3px] border-l-[var(--forma-info)]",
        success: "border-l-[3px] border-l-[var(--forma-success)]",
        warning: "border-l-[3px] border-l-[var(--forma-warning)]",
        danger: "border-l-[3px] border-l-[var(--forma-danger)]",
        accent: "border-l-[3px] border-l-[var(--forma-accent)]",
      },
      compact: {
        true: "p-3",
        false: "p-4",
      },
    },
    defaultVariants: {
      tone: "neutral",
      compact: false,
    },
  },
);

const TONE_TEXT: Record<IndexCalloutTone, string> = {
  neutral: "var(--forma-fg)",
  info: "var(--forma-info)",
  success: "var(--forma-success)",
  warning: "var(--forma-warning)",
  danger: "var(--forma-danger)",
  accent: "var(--forma-accent)",
};

export function IndexCallout({
  index,
  tag,
  title,
  tone = "neutral",
  action,
  compact = false,
  className,
  children,
  ...props
}: IndexCalloutProps) {
  const { theme } = useForma();
  const titleId = React.useId();

  const indexBadge =
    index && tag
      ? theme === "tui"
        ? `[${index} :: ${tag}]`
        : `${index} / ${tag}`
      : tag ?? index;

  return (
    <aside
      role="note"
      aria-labelledby={title ? titleId : undefined}
      className={cn(
        calloutVariants({ tone, compact }),
        theme === "bauhaus" && "border-2 border-[var(--forma-border)]",
        theme === "brutal" &&
          "border-[3px] border-[var(--forma-border)] shadow-[4px_4px_0px_#000000]",
        theme === "tui" && "bg-[var(--forma-bg)] border-[var(--forma-border)]",
        theme === "poster" &&
          "border-2 border-[var(--forma-border)] border-t-4 border-t-[var(--forma-accent)] border-l-2 border-l-[var(--forma-border)]",
        className,
      )}
      {...props}
    >
      {indexBadge ? (
        <div
          className={cn(
            "forma-mono forma-tabular shrink-0 text-[11px] font-bold uppercase tracking-[0.1em] sm:pt-0.5 sm:min-w-[6.5rem]",
            theme === "brutal" &&
              "self-start bg-[var(--forma-accent)] px-1.5 py-0.5 text-[var(--forma-accent-fg)]",
          )}
          style={theme === "brutal" ? undefined : { color: TONE_TEXT[tone] }}
        >
          {indexBadge}
        </div>
      ) : null}

      <div className="min-w-0 flex-1 flex flex-col gap-1">
        {title ? (
          <div
            id={titleId}
            className={cn(
              "forma-display text-sm font-bold leading-snug text-[var(--forma-fg)]",
              theme === "poster" && "uppercase tracking-[0.02em]",
            )}
          >
            {title}
          </div>
        ) : null}
        <div className="text-xs sm:text-sm leading-relaxed text-[var(--forma-muted)] break-words">
          {children}
        </div>
      </div>

      {action ? <div className="shrink-0 self-start sm:self-center">{action}</div> : null}
    </aside>
  );
}
