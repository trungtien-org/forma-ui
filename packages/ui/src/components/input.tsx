/**
 * @registry
 * name="input"
 * type="ui"
 * title="Input"
 * description="High-contrast geometric text input with crisp focus ring and optional monospace mode."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  mono?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, mono = false, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        "forma-input forma-inset w-full h-[var(--forma-control-h)] px-3 text-base sm:text-sm text-[var(--forma-fg)] placeholder:text-[var(--forma-muted)] focus-visible:outline-2 focus-visible:outline-[var(--forma-accent)] focus-visible:outline-offset-[-1px] disabled:opacity-50",
        mono && "forma-mono",
        className,
      )}
      {...props}
    />
  ),
);
Input.displayName = "Input";
