/**
 * @registry
 * name="countdown"
 * type="ui"
 * title="Countdown"
 * description="Four-block Solari-inspired architectural countdown timer with tabular digits, hairline split hinge, and completion callback."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface CountdownProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Target Unix timestamp (ms) or Date, or initial seconds via initialSeconds */
  targetDate?: Date | number;
  initialSeconds?: number;
  labels?: { d?: string; h?: string; m?: string; s?: string };
  compact?: boolean;
  onComplete?: () => void;
}

function calcRemaining(targetMs: number): number {
  return Math.max(0, Math.floor((targetMs - Date.now()) / 1000));
}

export function Countdown({
  targetDate,
  initialSeconds = 86400 + 3725,
  labels = { d: "DAYS", h: "HRS", m: "MIN", s: "SEC" },
  compact = false,
  onComplete,
  className,
  ...props
}: CountdownProps) {
  const targetMs = React.useMemo(() => {
    if (targetDate instanceof Date) return targetDate.getTime();
    if (typeof targetDate === "number") return targetDate;
    return Date.now() + initialSeconds * 1000;
  }, [targetDate, initialSeconds]);

  const [remaining, setRemaining] = React.useState(() => calcRemaining(targetMs));
  const completedRef = React.useRef(false);

  React.useEffect(() => {
    completedRef.current = false;
    setRemaining(calcRemaining(targetMs));
    const id = window.setInterval(() => {
      const next = calcRemaining(targetMs);
      setRemaining(next);
      if (next === 0 && !completedRef.current) {
        completedRef.current = true;
        onComplete?.();
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [targetMs, onComplete]);

  const days = Math.floor(remaining / 86400);
  const hours = Math.floor((remaining % 86400) / 3600);
  const minutes = Math.floor((remaining % 3600) / 60);
  const seconds = remaining % 60;

  const units = [
    { key: "d", value: days, label: labels.d ?? "DAYS" },
    { key: "h", value: hours, label: labels.h ?? "HRS" },
    { key: "m", value: minutes, label: labels.m ?? "MIN" },
    { key: "s", value: seconds, label: labels.s ?? "SEC" },
  ];

  return (
    <div
      role="timer"
      aria-live="off"
      className={cn("inline-flex items-stretch gap-2", className)}
      {...props}
    >
      {units.map((u, idx) => (
        <React.Fragment key={u.key}>
          <div
            className={cn(
              "forma-frame relative flex flex-col items-center justify-center bg-[var(--forma-flap-chassis-bg)] text-[var(--forma-flap-fg)] border-[var(--forma-border)]",
              compact ? "min-w-[48px] px-2 py-1.5" : "min-w-[68px] px-3 py-2.5",
            )}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-black/75"
            />
            <span
              className={cn(
                "forma-mono forma-tabular font-bold leading-none tracking-tight",
                compact ? "text-base" : "text-2xl sm:text-3xl",
              )}
            >
              {String(u.value).padStart(2, "0")}
            </span>
            <span className="forma-mono mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--forma-flap-muted)]">
              {u.label}
            </span>
          </div>
          {idx < units.length - 1 ? (
            <span
              aria-hidden="true"
              className="forma-mono self-center text-lg font-bold text-[var(--forma-accent)]"
            >
              :
            </span>
          ) : null}
        </React.Fragment>
      ))}
    </div>
  );
}
