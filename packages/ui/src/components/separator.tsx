/**
 * @registry
 * name="separator"
 * type="ui"
 * title="Separator"
 * description="Swiss hairline or heavy rule divider built on @base-ui/react/separator."
 * dependencies="@base-ui/react"
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { Separator as BaseSeparator } from "@base-ui/react/separator";
import { cn } from "../lib/cn";

export interface SeparatorProps
  extends React.ComponentPropsWithoutRef<typeof BaseSeparator> {
  strong?: boolean;
}

export const Separator = React.forwardRef<HTMLDivElement, SeparatorProps>(
  ({ className, orientation = "horizontal", strong = false, ...props }, ref) => (
    <BaseSeparator
      ref={ref}
      orientation={orientation}
      className={cn(
        "shrink-0",
        strong
          ? "bg-[var(--forma-border)]"
          : "bg-[var(--forma-border-subtle)]",
        orientation === "horizontal"
          ? "h-[var(--forma-border-width)] w-full"
          : "w-[var(--forma-border-width)] h-full",
        className,
      )}
      {...props}
    />
  ),
);
Separator.displayName = "Separator";
