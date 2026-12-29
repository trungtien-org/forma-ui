/**
 * @registry
 * name="dropdown-menu"
 * type="ui"
 * title="DropdownMenu"
 * description="Keyboard-navigable command dropdown built on @base-ui/react/menu."
 * dependencies="@base-ui/react"
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { Menu as BaseMenu } from "@base-ui/react/menu";
import { cn } from "../lib/cn";

export const DropdownMenu = BaseMenu.Root;
export const DropdownMenuTrigger = BaseMenu.Trigger;

export function DropdownMenuContent({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof BaseMenu.Popup>) {
  return (
    <BaseMenu.Portal>
      <BaseMenu.Positioner sideOffset={6} className="z-50">
        <BaseMenu.Popup
          className={cn(
            "forma-frame min-w-[200px] bg-[var(--forma-surface)] p-1 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--forma-focus-ring)]",
            className,
          )}
          {...props}
        />
      </BaseMenu.Positioner>
    </BaseMenu.Portal>
  );
}

export interface DropdownMenuItemProps
  extends React.ComponentPropsWithoutRef<typeof BaseMenu.Item> {
  shortcut?: string;
  danger?: boolean;
}

export function DropdownMenuItem({
  className,
  shortcut,
  danger = false,
  children,
  ...props
}: DropdownMenuItemProps) {
  return (
    <BaseMenu.Item
      className={cn(
        "flex cursor-pointer items-center justify-between gap-4 px-2.5 py-2 text-xs font-medium outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--forma-focus-ring)] data-[highlighted]:bg-[var(--forma-accent)] data-[highlighted]:text-[var(--forma-accent-fg)]",
        danger ? "text-[var(--forma-danger)]" : "text-[var(--forma-fg)]",
        className,
      )}
      {...props}
    >
      <span>{children}</span>
      {shortcut ? (
        <span className="forma-mono text-[11px] opacity-75">{shortcut}</span>
      ) : null}
    </BaseMenu.Item>
  );
}

export function DropdownMenuSeparator({ className }: { className?: string }) {
  return (
    <BaseMenu.Separator
      className={cn("my-1 h-px bg-[var(--forma-border-subtle)]", className)}
    />
  );
}
