/**
 * @registry
 * name="context-menu"
 * type="ui"
 * title="ContextMenu"
 * description="Crisp right-click architectural menu built on @base-ui/react/context-menu with keyboard shortcuts."
 * dependencies="@base-ui/react"
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { ContextMenu as BaseContextMenu } from "@base-ui/react/context-menu";
import { cn } from "../lib/cn";

export const ContextMenu = BaseContextMenu.Root;
export const ContextMenuTrigger = BaseContextMenu.Trigger;

export function ContextMenuContent({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof BaseContextMenu.Popup>) {
  return (
    <BaseContextMenu.Portal>
      <BaseContextMenu.Positioner className="z-50">
        <BaseContextMenu.Popup
          className={cn(
            "forma-frame min-w-[210px] bg-[var(--forma-surface)] p-1 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--forma-focus-ring)]",
            className,
          )}
          {...props}
        />
      </BaseContextMenu.Positioner>
    </BaseContextMenu.Portal>
  );
}

export interface ContextMenuItemProps
  extends React.ComponentPropsWithoutRef<typeof BaseContextMenu.Item> {
  shortcut?: string;
  danger?: boolean;
}

export function ContextMenuItem({
  className,
  shortcut,
  danger = false,
  children,
  ...props
}: ContextMenuItemProps) {
  return (
    <BaseContextMenu.Item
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
    </BaseContextMenu.Item>
  );
}

export function ContextMenuSeparator({ className }: { className?: string }) {
  return (
    <BaseContextMenu.Separator
      className={cn("my-1 h-px bg-[var(--forma-border-subtle)]", className)}
    />
  );
}
