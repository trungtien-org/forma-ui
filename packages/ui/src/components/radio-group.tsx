/**
 * @registry
 * name="radio-group"
 * type="ui"
 * title="RadioGroup"
 * description="Accessible geometric radio group built on @base-ui/react/radio-group."
 * dependencies="@base-ui/react"
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { Radio } from "@base-ui/react/radio";
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";

export interface RadioGroupProps
  extends React.ComponentPropsWithoutRef<typeof BaseRadioGroup> {}

export const RadioGroup = React.forwardRef<HTMLDivElement, RadioGroupProps>(
  ({ className, onValueChange, ...props }, ref) => {
    const { playSound } = useForma();
    return (
      <BaseRadioGroup
        ref={ref}
        onValueChange={(value, event) => {
          playSound("keyClick");
          onValueChange?.(value, event);
        }}
        className={cn("flex flex-col gap-2", className)}
        {...props}
      />
    );
  },
);
RadioGroup.displayName = "RadioGroup";

export interface RadioItemProps
  extends React.ComponentPropsWithoutRef<typeof Radio.Root> {
  label: string;
  description?: string;
}

export const RadioItem = React.forwardRef<HTMLButtonElement, RadioItemProps>(
  ({ className, label, description, ...props }, ref) => (
    <label className="inline-flex items-start gap-2.5 cursor-pointer select-none">
      <Radio.Root
        ref={ref}
        className={cn(
          "forma-interactive mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center bg-[var(--forma-surface)]",
          className,
        )}
        {...props}
      >
        <Radio.Indicator className="h-2.5 w-2.5 bg-[var(--forma-accent)]" />
      </Radio.Root>
      <span className="flex flex-col">
        <span className="text-sm font-semibold text-[var(--forma-fg)]">
          {label}
        </span>
        {description ? (
          <span className="text-xs text-[var(--forma-muted)]">
            {description}
          </span>
        ) : null}
      </span>
    </label>
  ),
);
RadioItem.displayName = "RadioItem";
