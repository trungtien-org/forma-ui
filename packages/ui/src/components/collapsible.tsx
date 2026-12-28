/**
 * @registry
 * name="collapsible"
 * type="ui"
 * title="Collapsible"
 * description="Expandable geometric disclosure panel built on @base-ui/react/collapsible."
 * dependencies="@base-ui/react"
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { Collapsible as BaseCollapsible } from "@base-ui/react/collapsible";
import { cn } from "../lib/cn";

export const Collapsible = BaseCollapsible.Root;

export function CollapsibleTrigger({
  className,
  children,
  ...props
}: React.ComponentPropsWithoutRef<typeof BaseCollapsible.Trigger>) {
  return (
    <BaseCollapsible.Trigger
      className={cn(
        "forma-interactive flex w-full items-center justify-between gap-3 bg-[var(--forma-surface)] px-3.5 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--forma-fg)]",
        className,
      )}
      {...props}
    >
      {children}
    </BaseCollapsible.Trigger>
  );
}

export function CollapsibleContent({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof BaseCollapsible.Panel>) {
  return (
    <BaseCollapsible.Panel
      className={cn(
        "mt-2 forma-surface p-3.5 text-sm text-[var(--forma-muted)]",
        className,
      )}
      {...props}
    />
  );
}
