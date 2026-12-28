/**
 * @registry
 * name="alert"
 * type="ui"
 * title="Alert"
 * description="Architectural callout banner with Swiss left color bar and semantic tone."
 * dependencies="class-variance-authority"
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/cn";

const alertVariants = cva(
  "forma-frame relative flex gap-3 px-4 py-3 text-sm border-l-4",
  {
    variants: {
      tone: {
        info: "border-l-[var(--forma-info)]",
        success: "border-l-[var(--forma-success)]",
        warning: "border-l-[var(--forma-warning)]",
        danger: "border-l-[var(--forma-danger)]",
        accent: "border-l-[var(--forma-accent)]",
      },
    },
    defaultVariants: {
      tone: "info",
    },
  },
);

export interface AlertProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof alertVariants> {
  code?: string;
  title?: string;
}

export function Alert({
  className,
  tone,
  code,
  title,
  children,
  ...props
}: AlertProps) {
  return (
    <div role="alert" className={cn(alertVariants({ tone }), className)} {...props}>
      {code ? (
        <span className="forma-mono text-xs font-bold uppercase tracking-[0.1em] text-[var(--forma-muted)] shrink-0 pt-0.5">
          {code}
        </span>
      ) : null}
      <div className="flex flex-col gap-0.5 min-w-0">
        {title ? (
          <div className="forma-display font-bold text-sm text-[var(--forma-fg)]">
            {title}
          </div>
        ) : null}
        <div className="text-sm text-[var(--forma-muted)]">{children}</div>
      </div>
    </div>
  );
}
