/**
 * @registry
 * name="checkbox"
 * type="ui"
 * title="Checkbox"
 * description="Accessible geometric checkbox built on @base-ui/react/checkbox."
 * dependencies="@base-ui/react"
 * registryDependencies="forma-provider, forma-icons"
 */
import * as React from "react";
import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import { cn } from "../lib/cn";
import { CheckIcon } from "../icons/FormaIcon";
import { useForma } from "../provider/FormaProvider";

export interface CheckboxProps
  extends React.ComponentPropsWithoutRef<typeof BaseCheckbox.Root> {
  label?: string;
}

export const Checkbox = React.forwardRef<HTMLButtonElement, CheckboxProps>(
  ({ className, label, onCheckedChange, ...props }, ref) => {
    const { playSound } = useForma();

    return (
      <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
        <BaseCheckbox.Root
          ref={ref}
          onCheckedChange={(checked, event) => {
            playSound("keyClick");
            onCheckedChange?.(checked, event);
          }}
          className={cn(
            "forma-interactive flex h-5 w-5 items-center justify-center bg-[var(--forma-surface)] data-[checked]:bg-[var(--forma-accent)] data-[checked]:text-[var(--forma-accent-fg)] disabled:opacity-45",
            className,
          )}
          {...props}
        >
          <BaseCheckbox.Indicator className="flex items-center justify-center">
            <CheckIcon size={13} strokeWidth={2.5} />
          </BaseCheckbox.Indicator>
        </BaseCheckbox.Root>
        {label ? (
          <span className="text-sm font-medium text-[var(--forma-fg)]">
            {label}
          </span>
        ) : null}
      </label>
    );
  },
);
Checkbox.displayName = "Checkbox";
