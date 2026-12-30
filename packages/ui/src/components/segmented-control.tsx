/**
 * @registry
 * name="segmented-control"
 * type="ui"
 * title="SegmentedControl"
 * description="Grid-locked single-select segmented control with GPU transform sliding indicator, arrow-key navigation, and reduced-motion parity."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";

export interface SegmentedControlOption<T extends string = string> {
  value: T;
  label: string;
  icon?: React.ReactNode;
  disabled?: boolean;
  count?: number | string;
}

export interface SegmentedControlProps<T extends string = string>
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  options: ReadonlyArray<SegmentedControlOption<T>>;
  value?: T;
  defaultValue?: T;
  onValueChange?: (value: T) => void;
  size?: "sm" | "md";
  fullWidth?: boolean;
  ariaLabel: string;
}

export function SegmentedControl<T extends string = string>({
  options,
  value: controlledValue,
  defaultValue,
  onValueChange,
  size = "md",
  fullWidth = false,
  ariaLabel,
  className,
  ...props
}: SegmentedControlProps<T>) {
  const { theme, reducedMotion, playSound } = useForma();
  const [uncontrolled, setUncontrolled] = React.useState<T | undefined>(
    defaultValue ?? options.find((o) => !o.disabled)?.value,
  );
  const activeValue = controlledValue ?? uncontrolled;

  const trackRef = React.useRef<HTMLDivElement | null>(null);
  const itemRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const hasMountedRef = React.useRef(false);
  const [indicator, setIndicator] = React.useState<{
    x: number;
    width: number;
    ready: boolean;
  }>({ x: 0, width: 0, ready: false });

  const activeIndex = Math.max(
    0,
    options.findIndex((opt) => opt.value === activeValue),
  );

  const measure = React.useCallback(() => {
    const el = itemRefs.current[activeIndex];
    if (!el) {
      setIndicator((prev) => ({ ...prev, ready: false }));
      return;
    }
    setIndicator({
      x: el.offsetLeft,
      width: el.offsetWidth,
      ready: true,
    });
  }, [activeIndex]);

  React.useLayoutEffect(() => {
    measure();
    const timer =
      typeof window !== "undefined"
        ? window.setTimeout(() => {
            hasMountedRef.current = true;
          }, 0)
        : 0;
    return () => {
      if (timer) window.clearTimeout(timer);
    };
  }, [measure, options.length, size, fullWidth, theme]);

  React.useEffect(() => {
    if (typeof ResizeObserver === "undefined" || !trackRef.current) return;
    const ro = new ResizeObserver(() => measure());
    ro.observe(trackRef.current);
    return () => ro.disconnect();
  }, [measure]);

  const selectValue = (next: T) => {
    if (next === activeValue) return;
    if (controlledValue === undefined) setUncontrolled(next);
    playSound("keyClick");
    onValueChange?.(next);
  };

  const moveFocus = (startIdx: number, dir: 1 | -1) => {
    const len = options.length;
    if (len === 0) return;
    for (let step = 1; step <= len; step++) {
      const idx = (startIdx + dir * step + len) % len;
      const opt = options[idx];
      if (opt && !opt.disabled) {
        selectValue(opt.value);
        itemRefs.current[idx]?.focus();
        return;
      }
    }
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number,
  ) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      moveFocus(idx, 1);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      moveFocus(idx, -1);
    } else if (e.key === "Home") {
      e.preventDefault();
      const firstIdx = options.findIndex((o) => !o.disabled);
      if (firstIdx >= 0) {
        selectValue(options[firstIdx].value);
        itemRefs.current[firstIdx]?.focus();
      }
    } else if (e.key === "End") {
      e.preventDefault();
      for (let i = options.length - 1; i >= 0; i--) {
        if (!options[i].disabled) {
          selectValue(options[i].value);
          itemRefs.current[i]?.focus();
          break;
        }
      }
    }
  };

  const indicatorStyle: React.CSSProperties = {
    transform: `translateX(${indicator.x}px)`,
    width: `${indicator.width}px`,
    transition:
      !hasMountedRef.current || reducedMotion
        ? "none"
        : "transform var(--forma-dur-glide) var(--forma-ease-glide), width var(--forma-dur-glide) var(--forma-ease-glide)",
    backgroundColor:
      theme === "swiss"
        ? "var(--forma-fg)"
        : theme === "bauhaus" || theme === "poster"
          ? "var(--forma-secondary)"
          : "var(--forma-accent)",
    boxShadow:
      theme === "bauhaus"
        ? "inset 0 -3px 0 0 var(--forma-tertiary)"
        : theme === "poster"
          ? "inset 0 -3px 0 0 var(--forma-accent)"
          : theme === "brutal"
            ? "inset 0 0 0 2px var(--forma-border)"
            : "none",
  };

  const activeTextClass =
    theme === "swiss"
      ? "text-[var(--forma-bg)]"
      : theme === "bauhaus" || theme === "poster"
        ? "text-[var(--forma-secondary-fg)]"
        : "text-[var(--forma-accent-fg)]";

  return (
    <div
      className={cn(
        "max-w-full overflow-x-auto",
        fullWidth ? "w-full" : "inline-block",
        className,
      )}
      {...props}
    >
      <div
        ref={trackRef}
        role="radiogroup"
        aria-label={ariaLabel}
        className={cn(
          "relative items-stretch p-0.5 bg-[var(--forma-surface-alt)] border-[var(--forma-border-width)] border-[var(--forma-border)] rounded-[var(--forma-radius)]",
          theme === "tui" && "bg-[var(--forma-bg)]",
          theme === "swiss" && "border-[var(--forma-border-subtle)]",
          fullWidth ? "grid w-full min-w-0" : "inline-flex",
        )}
        style={
          fullWidth
            ? {
                gridTemplateColumns: `repeat(${Math.max(1, options.length)}, minmax(0, 1fr))`,
              }
            : undefined
        }
      >
        {indicator.ready ? (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0.5 bottom-0.5 left-0 rounded-[var(--forma-radius-inner)]"
            style={indicatorStyle}
          />
        ) : null}

        {options.map((opt, idx) => {
          const isSelected = opt.value === activeValue;
          return (
            <button
              key={opt.value}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={opt.disabled}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => selectValue(opt.value)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={cn(
                "forma-touch-target-y forma-mono relative z-10 inline-flex min-w-[44px] cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap font-bold uppercase tracking-[0.06em] transition-[color,background-color] duration-[var(--forma-dur-fast)] ease-[var(--forma-ease-out)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--forma-focus-ring)] disabled:cursor-not-allowed disabled:opacity-40",
                size === "sm" ? "h-7 px-2.5 text-[11px]" : "h-8 px-3 text-xs",
                isSelected
                  ? cn(
                      activeTextClass,
                      !indicator.ready &&
                        (theme === "swiss"
                          ? "bg-[var(--forma-fg)]"
                          : theme === "bauhaus" || theme === "poster"
                            ? "bg-[var(--forma-secondary)]"
                            : "bg-[var(--forma-accent)]"),
                    )
                  : "text-[var(--forma-muted)] hover:text-[var(--forma-fg)]",
              )}
            >
              {opt.icon ? (
                <span aria-hidden="true" className="shrink-0">
                  {opt.icon}
                </span>
              ) : null}
              <span className="truncate">{opt.label}</span>
              {opt.count !== undefined ? (
                <span className="forma-tabular opacity-75 text-[10px]">
                  {opt.count}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}
