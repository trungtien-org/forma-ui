/**
 * @registry
 * name="toggle-group"
 * type="ui"
 * title="ToggleGroup"
 * description="Segmented architectural toggle bar built on @base-ui/react/toggle-group for single or multi-select modes."
 * dependencies="@base-ui/react"
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { ToggleGroup as BaseToggleGroup } from "@base-ui/react/toggle-group";
import { Toggle as BaseToggle } from "@base-ui/react/toggle";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";

export interface ToggleGroupProps
  extends React.ComponentPropsWithoutRef<typeof BaseToggleGroup> {
  size?: "sm" | "md";
}

export function ToggleGroup({
  className,
  size = "md",
  ...props
}: ToggleGroupProps) {
  return (
    <BaseToggleGroup
      data-size={size}
      className={cn(
        "inline-flex items-stretch border-[var(--forma-border-width)] border-[var(--forma-border)] bg-[var(--forma-surface)] divide-x divide-[var(--forma-border)]",
        className,
      )}
      {...props}
    />
  );
}

export interface ToggleGroupItemProps
  extends React.ComponentPropsWithoutRef<typeof BaseToggle> {}

export function ToggleGroupItem({
  className,
  onClick,
  ...props
}: ToggleGroupItemProps) {
  const { playSound } = useForma();
  return (
    <BaseToggle
      onClick={(e) => {
        playSound("keyClick");
        onClick?.(e);
      }}
      className={cn(
        "forma-mono cursor-pointer inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.06em] text-[var(--forma-fg)] transition-colors hover:bg-[var(--forma-surface-alt)] data-[pressed]:bg-[var(--forma-fg)] data-[pressed]:text-[var(--forma-bg)] focus-visible:outline-2 focus-visible:outline-[var(--forma-accent)]",
        className,
      )}
      {...props}
    />
  );
}
