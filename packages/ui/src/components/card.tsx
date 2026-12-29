/**
 * @registry
 * name="card"
 * type="ui"
 * title="Card"
 * description="Swiss architectural container with optional technical index rail, header rule, and footer."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  index?: string;
  interactive?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, index, interactive = false, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "forma-card forma-frame relative flex flex-col",
        interactive && "forma-interactive",
        className,
      )}
      {...props}
    >
      {index ? (
        <span className="forma-mono absolute top-0 right-0 px-2 py-0.5 text-[11px] font-bold uppercase tracking-[0.12em] bg-[var(--forma-fg)] text-[var(--forma-bg)]">
          {index}
        </span>
      ) : null}
      {children}
    </div>
  ),
);
Card.displayName = "Card";

export const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "flex flex-col gap-1.5 px-[var(--forma-pad-x)] py-[var(--forma-pad-y)] border-b border-[var(--forma-border-subtle)]",
      className,
    )}
    {...props}
  />
));
CardHeader.displayName = "CardHeader";

export const CardTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn(
      "forma-display text-lg font-bold tracking-tight text-[var(--forma-fg)]",
      className,
    )}
    {...props}
  />
));
CardTitle.displayName = "CardTitle";

export const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-sm text-[var(--forma-muted)] leading-relaxed", className)}
    {...props}
  />
));
CardDescription.displayName = "CardDescription";

export const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("px-[var(--forma-pad-x)] py-[var(--forma-pad-y)] flex-1", className)}
    {...props}
  />
));
CardContent.displayName = "CardContent";

export const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "flex items-center justify-between gap-2 px-[var(--forma-pad-x)] py-[var(--forma-pad-y)] border-t border-[var(--forma-border-subtle)] bg-[var(--forma-surface-alt)]",
      className,
    )}
    {...props}
  />
));
CardFooter.displayName = "CardFooter";
