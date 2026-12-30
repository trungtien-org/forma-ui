/**
 * @registry
 * name="switch"
 * type="ui"
 * title="Switch"
 * description="Tactile architectural toggle switch built on @base-ui/react/switch."
 * dependencies="@base-ui/react"
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { Switch as BaseSwitch } from "@base-ui/react/switch";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";

export interface SwitchProps
  extends React.ComponentPropsWithoutRef<typeof BaseSwitch.Root> {
  label?: string;
}

export const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(
  ({ className, label, onCheckedChange, ...props }, ref) => {
    const { playSound } = useForma();

    return (
      <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
        <BaseSwitch.Root
          ref={ref}
          onCheckedChange={(checked, event) => {
            playSound("keyClick");
            onCheckedChange?.(checked, event);
          }}
          className={cn(
            "group forma-touch-target forma-interactive relative inline-flex h-6 w-11 shrink-0 items-center p-0.5 bg-[var(--forma-surface-alt)] data-[checked]:bg-[var(--forma-accent)] disabled:opacity-45",
            className,
          )}
          {...props}
        >
          <BaseSwitch.Thumb className="block h-4 w-4 bg-[var(--forma-fg)] data-[checked]:bg-[var(--forma-accent-fg)] transition-transform duration-[var(--forma-dur-base)] ease-[var(--forma-ease-out)] translate-x-0 data-[checked]:translate-x-5 group-active:scale-x-110" />
        </BaseSwitch.Root>
        {label ? (
          <span className="text-sm font-medium text-[var(--forma-fg)]">
            {label}
          </span>
        ) : null}
      </label>
    );
  },
);
Switch.displayName = "Switch";
