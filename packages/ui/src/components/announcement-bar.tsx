/**
 * @registry
 * name="announcement-bar"
 * type="ui"
 * title="AnnouncementBar"
 * description="Swiss exhibition-grade announcement ribbon with index code, live message, optional CTA action, and dismiss control."
 * dependencies=""
 * registryDependencies="forma-provider, forma-icons"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { CloseIcon } from "../icons/FormaIcon";

export interface AnnouncementBarProps
  extends React.HTMLAttributes<HTMLDivElement> {
  code?: string;
  message: string;
  ctaLabel?: string;
  onCtaClick?: () => void;
  dismissible?: boolean;
  onDismiss?: () => void;
  tone?: "accent" | "inverted" | "surface";
  rightSlot?: React.ReactNode;
}

export function AnnouncementBar({
  code = "BULLETIN",
  message,
  ctaLabel,
  onCtaClick,
  dismissible = true,
  onDismiss,
  tone = "inverted",
  rightSlot,
  className,
  ...props
}: AnnouncementBarProps) {
  const [dismissed, setDismissed] = React.useState(false);

  if (dismissed) return null;

  const toneClasses = {
    accent:
      "bg-[var(--forma-accent)] text-[var(--forma-accent-fg)] border-[var(--forma-border)]",
    inverted:
      "bg-[var(--forma-fg)] text-[var(--forma-bg)] border-[var(--forma-border)]",
    surface:
      "bg-[var(--forma-surface-alt)] text-[var(--forma-fg)] border-[var(--forma-border)]",
  }[tone];

  return (
    <div
      role="region"
      aria-label={code}
      className={cn(
        "border-[var(--forma-border-width)] px-4 py-2.5 flex flex-wrap items-center justify-between gap-3",
        toneClasses,
        className,
      )}
      {...props}
    >
      <div className="flex flex-wrap items-center gap-2.5 min-w-0">
        {code ? (
          <span className="forma-mono px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] border border-current/45 shrink-0">
            {code}
          </span>
        ) : null}
        <p className="text-xs sm:text-sm font-medium leading-snug">{message}</p>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {rightSlot}
        {ctaLabel ? (
          <button
            type="button"
            onClick={onCtaClick}
            className="forma-mono cursor-pointer border border-current px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.08em] hover:opacity-80"
          >
            {ctaLabel} →
          </button>
        ) : null}
        {dismissible ? (
          <button
            type="button"
            aria-label="Dismiss announcement"
            onClick={() => {
              setDismissed(true);
              onDismiss?.();
            }}
            className="cursor-pointer p-1 opacity-75 hover:opacity-100"
          >
            <CloseIcon size={14} />
          </button>
        ) : null}
      </div>
    </div>
  );
}
