/**
 * @registry
 * name="textarea"
 * type="ui"
 * title="Textarea"
 * description="Multi-line structured text input aligned to the Forma baseline grid."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  mono?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, mono = false, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        "forma-input forma-inset w-full min-h-[88px] px-3 py-2 text-base sm:text-sm text-[var(--forma-fg)] placeholder:text-[var(--forma-muted)] focus-visible:outline-2 focus-visible:outline-[var(--forma-accent)] focus-visible:outline-offset-[-1px] disabled:opacity-50 resize-y",
        mono && "forma-mono",
        className,
      )}
      {...props}
    />
  ),
);
Textarea.displayName = "Textarea";
