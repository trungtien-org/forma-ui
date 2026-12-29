/**
 * @registry
 * name="tabs"
 * type="ui"
 * title="Tabs"
 * description="Swiss hairline and active-rule tab navigation built on @base-ui/react/tabs."
 * dependencies="@base-ui/react"
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";

export function Tabs({
  className,
  onValueChange,
  ...props
}: React.ComponentPropsWithoutRef<typeof BaseTabs.Root>) {
  const { playSound } = useForma();
  return (
    <BaseTabs.Root
      onValueChange={(value, event) => {
        playSound("keyClick");
        onValueChange?.(value, event);
      }}
      className={cn("flex flex-col gap-4", className)}
      {...props}
    />
  );
}

export function TabsList({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof BaseTabs.List>) {
  return (
    <BaseTabs.List
      className={cn(
        "flex flex-wrap items-center gap-1 border-b-[var(--forma-border-width)] border-[var(--forma-border)] pb-0",
        className,
      )}
      {...props}
    />
  );
}

export function TabsTrigger({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof BaseTabs.Tab>) {
  return (
    <BaseTabs.Tab
      className={cn(
        "forma-mono relative cursor-pointer px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--forma-muted)] transition-colors hover:text-[var(--forma-fg)] data-[selected]:bg-[var(--forma-fg)] data-[selected]:text-[var(--forma-bg)] focus-visible:outline-2 focus-visible:outline-[var(--forma-accent)]",
        className,
      )}
      {...props}
    />
  );
}

export function TabsContent({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof BaseTabs.Panel>) {
  return <BaseTabs.Panel className={cn("outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--forma-focus-ring)]", className)} {...props} />;
}
