/**
 * @registry
 * name="popover"
 * type="ui"
 * title="Popover"
 * description="Anchored contextual surface built on @base-ui/react/popover."
 * dependencies="@base-ui/react"
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { Popover as BasePopover } from "@base-ui/react/popover";
import { cn } from "../lib/cn";

export const Popover = BasePopover.Root;
export const PopoverTrigger = BasePopover.Trigger;

export interface PopoverContentProps
  extends React.ComponentPropsWithoutRef<typeof BasePopover.Popup> {
  sideOffset?: number;
}

export function PopoverContent({
  className,
  sideOffset = 6,
  ...props
}: PopoverContentProps) {
  return (
    <BasePopover.Portal>
      <BasePopover.Positioner sideOffset={sideOffset} className="z-50">
        <BasePopover.Popup
          className={cn(
            "forma-frame w-72 bg-[var(--forma-surface)] p-4 text-sm text-[var(--forma-fg)] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--forma-focus-ring)]",
            className,
          )}
          {...props}
        />
      </BasePopover.Positioner>
    </BasePopover.Portal>
  );
}
