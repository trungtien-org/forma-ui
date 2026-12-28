/**
 * @registry
 * name="scroll-area"
 * type="ui"
 * title="ScrollArea"
 * description="Custom geometric scrollbar viewport built on @base-ui/react/scroll-area."
 * dependencies="@base-ui/react"
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { ScrollArea as BaseScrollArea } from "@base-ui/react/scroll-area";
import { cn } from "../lib/cn";

export interface ScrollAreaProps
  extends React.ComponentPropsWithoutRef<typeof BaseScrollArea.Root> {
  viewportClassName?: string;
}

export function ScrollArea({
  className,
  viewportClassName,
  children,
  ...props
}: ScrollAreaProps) {
  return (
    <BaseScrollArea.Root
      className={cn("relative overflow-hidden", className)}
      {...props}
    >
      <BaseScrollArea.Viewport
        className={cn("h-full w-full overscroll-contain pr-2", viewportClassName)}
      >
        {children}
      </BaseScrollArea.Viewport>
      <BaseScrollArea.Scrollbar
        orientation="vertical"
        className="flex w-2 touch-none select-none bg-[var(--forma-surface-alt)] border-l border-[var(--forma-border-subtle)] p-[1px]"
      >
        <BaseScrollArea.Thumb className="relative flex-1 bg-[var(--forma-border)]" />
      </BaseScrollArea.Scrollbar>
    </BaseScrollArea.Root>
  );
}
