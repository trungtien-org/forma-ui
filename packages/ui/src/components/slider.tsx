/**
 * @registry
 * name="slider"
 * type="ui"
 * title="Slider"
 * description="Precision calibrated range slider built on @base-ui/react/slider."
 * dependencies="@base-ui/react"
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { Slider as BaseSlider } from "@base-ui/react/slider";
import { cn } from "../lib/cn";

export interface SliderProps
  extends React.ComponentPropsWithoutRef<typeof BaseSlider.Root> {
  label?: string;
  showValue?: boolean;
}

export function Slider({
  className,
  label,
  showValue = true,
  value,
  defaultValue,
  ...props
}: SliderProps) {
  const displayVal = value ?? defaultValue;
  const formatted = Array.isArray(displayVal)
    ? displayVal.join("–")
    : displayVal !== undefined
      ? String(displayVal)
      : "";

  return (
    <div className={cn("flex flex-col gap-2 w-full", className)}>
      {label || showValue ? (
        <div className="flex items-center justify-between text-xs">
          {label ? (
            <span className="forma-mono font-semibold uppercase tracking-[0.08em] text-[var(--forma-fg)]">
              {label}
            </span>
          ) : (
            <span />
          )}
          {showValue && formatted ? (
            <span className="forma-mono font-bold text-[var(--forma-accent)]">
              {formatted}
            </span>
          ) : null}
        </div>
      ) : null}
      <BaseSlider.Root
        value={value}
        defaultValue={defaultValue}
        className="relative flex w-full touch-none select-none items-center py-2"
        {...props}
      >
        <BaseSlider.Control className="flex w-full items-center cursor-pointer">
          <BaseSlider.Track className="relative h-2 w-full bg-[var(--forma-surface-alt)] border border-[var(--forma-border)]">
            <BaseSlider.Indicator className="h-full bg-[var(--forma-accent)]" />
            <BaseSlider.Thumb className="block h-5 w-3.5 bg-[var(--forma-fg)] border border-[var(--forma-bg)] cursor-grab active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-[var(--forma-accent)]" />
          </BaseSlider.Track>
        </BaseSlider.Control>
      </BaseSlider.Root>
    </div>
  );
}
