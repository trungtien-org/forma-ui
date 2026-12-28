/**
 * @registry
 * name="kbd"
 * type="ui"
 * title="Kbd"
 * description="High-density TUI keyboard shortcut badge ([⌘K], [J/K], [ESC])."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface KbdProps extends React.HTMLAttributes<HTMLElement> {
  inverted?: boolean;
}

export function Kbd({ className, inverted = false, ...props }: KbdProps) {
  return (
    <kbd
      className={cn(
        "forma-mono inline-flex items-center justify-center min-w-[20px] px-1.5 py-0.5 text-[11px] font-semibold leading-none border border-[var(--forma-border)] rounded-[var(--forma-radius)]",
        inverted
          ? "bg-[var(--forma-fg)] text-[var(--forma-bg)]"
          : "bg-[var(--forma-surface-alt)] text-[var(--forma-fg)]",
        className,
      )}
      {...props}
    />
  );
}
