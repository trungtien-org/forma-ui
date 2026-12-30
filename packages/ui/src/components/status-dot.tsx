/**
 * @registry
 * name="status-dot"
 * type="ui"
 * title="StatusDot"
 * description="Razor-sharp geometric status indicator across 5 semantic tones with optional reduced-motion-safe pulse and movement-adaptive shape."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";

export type StatusDotTone =
  | "neutral"
  | "success"
  | "warning"
  | "danger"
  | "info";

export interface StatusDotProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: StatusDotTone;
  label?: string;
  pulse?: boolean;
  size?: "sm" | "md" | "lg";
  shape?: "auto" | "square" | "circle" | "diamond";
}

const TONE_COLOR: Record<StatusDotTone, string> = {
  neutral: "var(--forma-muted)",
  success: "var(--forma-success)",
  warning: "var(--forma-warning)",
  danger: "var(--forma-danger)",
  info: "var(--forma-info)",
};

const SIZE_PX: Record<"sm" | "md" | "lg", string> = {
  sm: "h-1.5 w-1.5",
  md: "h-2 w-2",
  lg: "h-2.5 w-2.5",
};

export function StatusDot({
  tone = "neutral",
  label,
  pulse = false,
  size = "md",
  shape = "auto",
  className,
  "aria-label": ariaLabel,
  ...props
}: StatusDotProps) {
  const { theme, reducedMotion } = useForma();
  const resolvedShape =
    shape === "auto"
      ? theme === "bauhaus"
        ? "circle"
        : theme === "poster"
          ? "diamond"
          : "square"
      : shape;

  const color = TONE_COLOR[tone];
  const showPulse = pulse && !reducedMotion;

  const shapeClass =
    resolvedShape === "circle"
      ? "rounded-full"
      : resolvedShape === "diamond"
        ? "rotate-45 rounded-none"
        : "rounded-none";

  return (
    <span
      role={label ? undefined : "status"}
      aria-label={label ? undefined : ariaLabel ?? `${tone} status`}
      className={cn(
        "inline-flex min-w-0 items-center gap-2 align-middle",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn("relative inline-flex shrink-0 items-center justify-center", SIZE_PX[size])}
      >
        {showPulse ? (
          <span
            data-forma-pulse="true"
            className={cn(
              "forma-status-pulse-ring absolute inset-0",
              shapeClass,
            )}
            style={{ backgroundColor: color }}
          />
        ) : null}
        <span
          className={cn(
            "relative block h-full w-full",
            shapeClass,
            theme === "bauhaus" && "border border-[var(--forma-border)]",
            theme === "brutal" && "border-2 border-[var(--forma-border)]",
          )}
          style={{ backgroundColor: color }}
        />
      </span>
      {label ? (
        <span className="forma-mono truncate text-[11px] font-bold uppercase leading-none tracking-[0.08em] text-[var(--forma-fg)]">
          {label}
        </span>
      ) : null}
    </span>
  );
}
