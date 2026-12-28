/**
 * @registry
 * name="label"
 * type="ui"
 * title="Label"
 * description="Typographic field label with optional Swiss index prefix."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface LabelProps
  extends React.LabelHTMLAttributes<HTMLLabelElement> {
  index?: string;
}

export const Label = React.forwardRef<HTMLLabelElement, LabelProps>(
  ({ className, index, children, ...props }, ref) => (
    <label
      ref={ref}
      className={cn(
        "forma-mono inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--forma-fg)]",
        className,
      )}
      {...props}
    >
      {index ? (
        <span className="text-[var(--forma-accent)] font-bold">{index}</span>
      ) : null}
      {children}
    </label>
  ),
);
Label.displayName = "Label";
