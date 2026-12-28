/**
 * @registry
 * name="form-field"
 * type="ui"
 * title="FormField"
 * description="Structured Swiss form field wrapper uniting indexed label, required glyph, helper metadata, and high-contrast error state."
 * dependencies=""
 * registryDependencies="forma-provider, label"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { Label } from "./label";

export interface FormFieldProps extends React.HTMLAttributes<HTMLDivElement> {
  label: string;
  htmlFor?: string;
  index?: string;
  required?: boolean;
  hint?: string;
  error?: string;
}

export function FormField({
  label,
  htmlFor,
  index,
  required = false,
  hint,
  error,
  className,
  children,
  ...props
}: FormFieldProps) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)} {...props}>
      <div className="flex items-center justify-between gap-2">
        <Label htmlFor={htmlFor} index={index}>
          <span>{label}</span>
          {required ? (
            <span
              aria-hidden="true"
              className="ml-1 text-[var(--forma-accent)] font-bold"
            >
              *
            </span>
          ) : null}
        </Label>
        {error ? (
          <span
            role="alert"
            className="forma-mono text-[10px] font-bold uppercase tracking-[0.06em] text-[var(--forma-danger)]"
          >
            ERR · {error}
          </span>
        ) : null}
      </div>
      {children}
      {hint && !error ? (
        <p className="forma-mono text-[11px] text-[var(--forma-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
