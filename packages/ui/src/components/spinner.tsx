/**
 * @registry
 * name="spinner"
 * type="ui"
 * title="Spinner"
 * description="Geometric Swiss mechanical activity indicator in ring, cross, or TUI-frame variants with zero soft glow."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface SpinnerProps extends React.HTMLAttributes<HTMLSpanElement> {
  size?: "sm" | "md" | "lg";
  variant?: "ring" | "blocks" | "cross";
  label?: string;
}

const SIZE_MAP = {
  sm: 16,
  md: 24,
  lg: 36,
};

export function Spinner({
  size = "md",
  variant = "ring",
  label = "Loading",
  className,
  ...props
}: SpinnerProps) {
  const px = SIZE_MAP[size];

  return (
    <span
      role="status"
      aria-label={label}
      className={cn("inline-flex items-center gap-2 text-[var(--forma-fg)]", className)}
      {...props}
    >
      {variant === "ring" ? (
        <svg
          width={px}
          height={px}
          viewBox="0 0 24 24"
          fill="none"
          className="animate-spin"
          aria-hidden="true"
        >
          <rect
            x="2.5"
            y="2.5"
            width="19"
            height="19"
            stroke="currentColor"
            strokeOpacity="0.2"
            strokeWidth="2.5"
          />
          <path
            d="M2.5 12V2.5H12"
            stroke="var(--forma-accent)"
            strokeWidth="2.5"
          />
        </svg>
      ) : variant === "cross" ? (
        <svg
          width={px}
          height={px}
          viewBox="0 0 24 24"
          fill="none"
          className="animate-spin"
          aria-hidden="true"
        >
          <path
            d="M12 2V22M2 12H22"
            stroke="var(--forma-accent)"
            strokeWidth="3"
          />
        </svg>
      ) : (
        <span className="inline-flex items-center gap-1" aria-hidden="true">
          <span className="h-2 w-2 bg-[var(--forma-accent)] animate-pulse" />
          <span className="h-2 w-2 bg-[var(--forma-fg)] animate-pulse [animation-delay:120ms]" />
          <span className="h-2 w-2 bg-[var(--forma-muted)] animate-pulse [animation-delay:240ms]" />
        </span>
      )}
      <span className="sr-only">{label}</span>
    </span>
  );
}
