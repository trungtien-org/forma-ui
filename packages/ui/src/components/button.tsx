/**
 * @registry
 * name="button"
 * type="ui"
 * title="Button"
 * description="Theme-adaptive geometric action button with keyboard shortcut hint, optional mechanical audio click, and physical press feedback."
 * dependencies="class-variance-authority"
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";

export const buttonVariants = cva(
  "forma-btn forma-interactive inline-flex items-center justify-center gap-2 font-semibold uppercase tracking-[0.06em] whitespace-nowrap select-none disabled:opacity-45 disabled:pointer-events-none",
  {
    variants: {
      variant: {
        primary:
          "forma-btn-tactile bg-[var(--forma-accent)] text-[var(--forma-accent-fg)] border-[var(--forma-border)] hover:brightness-95",
        secondary:
          "forma-btn-tactile bg-[var(--forma-secondary)] text-[var(--forma-secondary-fg)] border-[var(--forma-border)] hover:brightness-110",
        outline:
          "forma-btn-tactile bg-[var(--forma-surface)] text-[var(--forma-fg)] border-[var(--forma-border)] hover:bg-[var(--forma-surface-alt)]",
        ghost:
          "bg-transparent text-[var(--forma-fg)] !border-transparent !shadow-none hover:bg-[var(--forma-surface-alt)] hover:!border-[var(--forma-border-subtle)] hover:!shadow-none",
        danger:
          "forma-btn-tactile bg-[var(--forma-danger)] text-[var(--forma-danger-fg)] border-[var(--forma-border)] hover:brightness-95",
        tertiary:
          "forma-btn-tactile bg-[var(--forma-tertiary)] text-[var(--forma-tertiary-fg)] border-[var(--forma-border)] hover:brightness-95",
      },
      size: {
        sm: "forma-touch-target h-8 px-3 text-[11px]",
        md: "h-[var(--forma-control-h)] px-4 text-xs",
        lg: "h-12 px-6 text-sm",
        icon: "forma-touch-target h-[var(--forma-control-h)] w-[var(--forma-control-h)] p-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  shortcut?: string;
  silent?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      shortcut,
      silent = false,
      onClick,
      children,
      type = "button",
      ...props
    },
    ref,
  ) => {
    const { playSound } = useForma();

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (!silent) playSound("keyClick");
      onClick?.(e);
    };

    return (
      <button
        ref={ref}
        type={type}
        data-forma-variant={variant ?? "primary"}
        data-forma-icon-btn={size === "icon" ? "true" : undefined}
        className={cn(buttonVariants({ variant, size }), className)}
        onClick={handleClick}
        {...props}
      >
        {children}
        {shortcut ? (
          <span className="forma-mono ml-1 px-1 py-0.5 text-[11px] leading-none border border-current/40 opacity-80">
            {shortcut}
          </span>
        ) : null}
      </button>
    );
  },
);
Button.displayName = "Button";
