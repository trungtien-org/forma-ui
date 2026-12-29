/**
 * @registry
 * name="input-group"
 * type="ui"
 * title="InputGroup"
 * description="Composite input frame pairing monospace prefix and suffix addons seamlessly on a shared Swiss hairline border."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface InputGroupProps extends React.HTMLAttributes<HTMLDivElement> {}

export function InputGroup({ className, ...props }: InputGroupProps) {
  return (
    <div
      className={cn(
        "forma-inset flex h-[var(--forma-control-h)] w-full items-stretch bg-[var(--forma-surface)] focus-within:outline-2 focus-within:outline-[var(--forma-accent)]",
        className,
      )}
      {...props}
    />
  );
}

export interface InputAddonProps extends React.HTMLAttributes<HTMLSpanElement> {
  position?: "start" | "end";
}

export function InputAddon({
  position = "start",
  className,
  ...props
}: InputAddonProps) {
  return (
    <span
      className={cn(
        "forma-mono inline-flex items-center bg-[var(--forma-surface-alt)] px-3 text-[11px] font-bold uppercase tracking-[0.06em] text-[var(--forma-muted)] select-none shrink-0",
        position === "start"
          ? "border-r border-[var(--forma-border)]"
          : "border-l border-[var(--forma-border)]",
        className,
      )}
      {...props}
    />
  );
}

export const InputGroupControl = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      "min-w-0 flex-1 bg-transparent px-3 text-sm text-[var(--forma-fg)] placeholder:text-[var(--forma-muted)] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--forma-focus-ring)]",
      className,
    )}
    {...props}
  />
));
InputGroupControl.displayName = "InputGroupControl";
