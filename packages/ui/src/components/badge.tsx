/**
 * @registry
 * name="badge"
 * type="ui"
 * title="Badge"
 * description="Technical index tag, status pill, and Kandinsky geometric marker."
 * dependencies="class-variance-authority"
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/cn";

export const badgeVariants = cva(
  "forma-badge forma-mono inline-flex w-fit self-start items-center gap-1.5 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] border border-solid border-[length:var(--forma-border-width)] rounded-[var(--forma-radius)] leading-tight whitespace-nowrap",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--forma-surface-alt)] text-[var(--forma-fg)] border-[var(--forma-border)]",
        accent:
          "bg-[var(--forma-accent)] text-[var(--forma-accent-fg)] border-[var(--forma-border)]",
        secondary:
          "bg-[var(--forma-secondary)] text-[var(--forma-secondary-fg)] border-[var(--forma-border)]",
        tertiary:
          "bg-[var(--forma-tertiary)] text-[var(--forma-tertiary-fg)] border-[var(--forma-border)]",
        outline:
          "bg-transparent text-[var(--forma-fg)] border-[var(--forma-border)]",
        success:
          "bg-[var(--forma-success)] text-white border-[var(--forma-border)]",
        warning:
          "bg-[var(--forma-warning)] text-black border-[var(--forma-border)]",
        danger:
          "bg-[var(--forma-danger)] text-white border-[var(--forma-border)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  dot?: boolean;
}

export function Badge({
  className,
  variant,
  dot = false,
  children,
  ...props
}: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props}>
      {dot ? (
        <span
          aria-hidden="true"
          className="inline-block h-1.5 w-1.5 bg-current shrink-0"
        />
      ) : null}
      {children}
    </span>
  );
}
