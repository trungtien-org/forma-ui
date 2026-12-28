/**
 * @registry
 * name="skeleton"
 * type="ui"
 * title="Skeleton"
 * description="Geometric placeholder shimmer block aligned to Forma surfaces."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";

export function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "forma-skeleton border border-[var(--forma-border-subtle)] rounded-[var(--forma-radius)]",
        className,
      )}
      {...props}
    />
  );
}
