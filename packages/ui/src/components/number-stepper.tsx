/**
 * @registry
 * name="number-stepper"
 * type="ui"
 * title="NumberStepper"
 * description="Precision tabular-nums numeric stepper with min/max/step bounds, press-and-hold repeat, tactile 0.94 press scale, and keyboard spinbutton support."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";

export interface NumberStepperProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  precision?: number;
  label?: string;
  unit?: string;
  size?: "sm" | "md";
  disabled?: boolean;
  allowDirectInput?: boolean;
}

function clampAndRound(
  val: number,
  min: number,
  max: number,
  precision: number,
): number {
  const clamped = Math.min(max, Math.max(min, val));
  return Number(clamped.toFixed(precision));
}

function inferPrecision(step: number): number {
  const text = String(step);
  const dot = text.indexOf(".");
  return dot >= 0 ? text.length - dot - 1 : 0;
}

export function NumberStepper({
  value: controlledValue,
  defaultValue = 0,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  precision,
  label,
  unit,
  size = "md",
  disabled = false,
  allowDirectInput = false,
  className,
  ...props
}: NumberStepperProps) {
  const { theme, playSound } = useForma();
  const decimals = precision ?? inferPrecision(step);
  const [uncontrolled, setUncontrolled] = React.useState(() =>
    clampAndRound(defaultValue, min, max, decimals),
  );
  const current =
    controlledValue !== undefined
      ? clampAndRound(controlledValue, min, max, decimals)
      : uncontrolled;

  const [draft, setDraft] = React.useState(() => current.toFixed(decimals));
  const [isEditing, setIsEditing] = React.useState(false);

  const holdDelayRef = React.useRef<number | null>(null);
  const holdIntervalRef = React.useRef<number | null>(null);
  const currentRef = React.useRef(current);
  currentRef.current = current;

  React.useEffect(() => {
    if (!isEditing) {
      setDraft(current.toFixed(decimals));
    }
  }, [current, decimals, isEditing]);

  const stopHold = React.useCallback(() => {
    if (holdDelayRef.current !== null) {
      window.clearTimeout(holdDelayRef.current);
      holdDelayRef.current = null;
    }
    if (holdIntervalRef.current !== null) {
      window.clearInterval(holdIntervalRef.current);
      holdIntervalRef.current = null;
    }
  }, []);

  React.useEffect(() => stopHold, [stopHold]);

  const commit = React.useCallback(
    (raw: number, silent = false) => {
      const next = clampAndRound(raw, min, max, decimals);
      if (next === currentRef.current) return;
      currentRef.current = next;
      if (controlledValue === undefined) setUncontrolled(next);
      if (!silent) playSound("keyClick");
      onValueChange?.(next);
    },
    [controlledValue, decimals, max, min, onValueChange, playSound],
  );

  const nudge = React.useCallback(
    (delta: number) => {
      if (disabled) return;
      commit(currentRef.current + delta);
    },
    [commit, disabled],
  );

  const startHold = (delta: number) => {
    if (disabled) return;
    stopHold();
    nudge(delta);
    holdDelayRef.current = window.setTimeout(() => {
      holdIntervalRef.current = window.setInterval(() => {
        const next = clampAndRound(
          currentRef.current + delta,
          min,
          max,
          decimals,
        );
        if (next === currentRef.current) {
          stopHold();
          return;
        }
        commit(next, true);
      }, 85);
    }, 360);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (disabled) return;
    if (e.key === "ArrowUp") {
      e.preventDefault();
      nudge(step);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      nudge(-step);
    } else if (e.key === "PageUp") {
      e.preventDefault();
      nudge(step * 10);
    } else if (e.key === "PageDown") {
      e.preventDefault();
      nudge(-step * 10);
    } else if (e.key === "Home") {
      e.preventDefault();
      commit(min);
    } else if (e.key === "End") {
      e.preventDefault();
      commit(max);
    }
  };

  const atMin = current <= min;
  const atMax = current >= max;
  const formatted = current.toFixed(decimals);
  const valueText = unit ? `${formatted} ${unit}` : formatted;

  const btnSize = size === "sm" ? "h-9 w-9 sm:h-8 sm:w-8" : "h-9 w-9";

  return (
    <div
      className={cn(
        "inline-flex w-fit self-start min-w-0 flex-col items-start gap-1",
        disabled && "opacity-50",
        className,
      )}
      {...props}
    >
      {label ? (
        <span className="forma-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--forma-muted)]">
          {label}
        </span>
      ) : null}
      <div
        className={cn(
          "inline-flex w-fit min-w-0 items-stretch bg-[var(--forma-surface)] border-[var(--forma-border-width)] border-[var(--forma-border)] rounded-[var(--forma-radius)]",
          theme === "brutal" && "shadow-[4px_4px_0px_#000000]",
          theme === "tui" && "bg-[var(--forma-bg)]",
          theme === "poster" && "border-l-4 border-l-[var(--forma-secondary)]",
        )}
      >
        <button
          type="button"
          disabled={disabled || atMin}
          aria-label={`Decrease ${label ?? "value"}`}
          onPointerDown={(e) => {
            if (e.button !== 0 && e.pointerType === "mouse") return;
            startHold(-step);
          }}
          onPointerUp={stopHold}
          onPointerLeave={stopHold}
          onPointerCancel={stopHold}
          onClick={(e) => {
            // Keyboard Enter/Space activation (mouse handled via pointerdown)
            if (e.detail === 0) nudge(-step);
          }}
          className={cn(
            "forma-touch-target forma-mono inline-flex shrink-0 cursor-pointer items-center justify-center border-r border-[var(--forma-border)] bg-[var(--forma-surface-alt)] text-sm font-bold text-[var(--forma-fg)] transition-[transform,background-color,color] duration-[var(--forma-dur-fast)] ease-[var(--forma-ease-out)] active:scale-[0.94] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--forma-focus-ring)] disabled:cursor-not-allowed disabled:opacity-35",
            theme === "tui" && "bg-[var(--forma-bg)] text-[var(--forma-accent)]",
            theme === "bauhaus" && "hover:bg-[var(--forma-tertiary)] hover:text-[var(--forma-tertiary-fg)]",
            btnSize,
          )}
        >
          <span aria-hidden="true">−</span>
        </button>

        {allowDirectInput ? (
          <div className="flex min-w-[4.5rem] items-center justify-center gap-1 px-2">
            <input
              type="text"
              inputMode="decimal"
              role="spinbutton"
              disabled={disabled}
              aria-label={label ?? "Numeric value"}
              aria-valuenow={current}
              aria-valuemin={min}
              aria-valuemax={max}
              aria-valuetext={valueText}
              value={isEditing ? draft : formatted}
              onFocus={() => {
                setDraft(formatted);
                setIsEditing(true);
              }}
              onChange={(e) => setDraft(e.target.value)}
              onBlur={() => {
                setIsEditing(false);
                const parsed = Number.parseFloat(draft);
                if (Number.isFinite(parsed)) {
                  commit(parsed);
                } else {
                  setDraft(formatted);
                }
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.currentTarget.blur();
                } else if (e.key === "Escape") {
                  setDraft(formatted);
                  setIsEditing(false);
                  e.currentTarget.blur();
                } else {
                  handleKeyDown(e);
                }
              }}
              className="forma-mono forma-tabular w-12 bg-transparent text-center text-base sm:text-sm font-bold text-[var(--forma-fg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--forma-focus-ring)]"
            />
            {unit ? (
              <span className="forma-mono text-[11px] font-semibold uppercase text-[var(--forma-muted)]">
                {unit}
              </span>
            ) : null}
          </div>
        ) : (
          <div
            role="spinbutton"
            tabIndex={disabled ? -1 : 0}
            aria-label={label ?? "Numeric value"}
            aria-valuenow={current}
            aria-valuemin={min}
            aria-valuemax={max}
            aria-valuetext={valueText}
            onKeyDown={handleKeyDown}
            className={cn(
              "forma-mono forma-tabular flex min-w-[4.5rem] items-center justify-center gap-1 px-3 text-sm font-bold text-[var(--forma-fg)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--forma-focus-ring)]",
              theme === "poster" && "forma-display text-base",
              theme === "tui" && "text-[var(--forma-accent)]",
            )}
          >
            <span>{formatted}</span>
            {unit ? (
              <span className="text-[11px] font-semibold uppercase text-[var(--forma-muted)]">
                {unit}
              </span>
            ) : null}
          </div>
        )}

        <button
          type="button"
          disabled={disabled || atMax}
          aria-label={`Increase ${label ?? "value"}`}
          onPointerDown={(e) => {
            if (e.button !== 0 && e.pointerType === "mouse") return;
            startHold(step);
          }}
          onPointerUp={stopHold}
          onPointerLeave={stopHold}
          onPointerCancel={stopHold}
          onClick={(e) => {
            if (e.detail === 0) nudge(step);
          }}
          className={cn(
            "forma-touch-target forma-mono inline-flex shrink-0 cursor-pointer items-center justify-center border-l border-[var(--forma-border)] text-sm font-bold transition-[transform,background-color,color] duration-[var(--forma-dur-fast)] ease-[var(--forma-ease-out)] active:scale-[0.94] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--forma-focus-ring)] disabled:cursor-not-allowed disabled:opacity-35",
            theme === "brutal"
              ? "bg-[var(--forma-accent)] text-[var(--forma-accent-fg)]"
              : theme === "tui"
                ? "bg-[var(--forma-bg)] text-[var(--forma-accent)]"
                : "bg-[var(--forma-surface-alt)] text-[var(--forma-fg)]",
            theme === "bauhaus" && "hover:bg-[var(--forma-secondary)] hover:text-[var(--forma-secondary-fg)]",
            btnSize,
          )}
        >
          <span aria-hidden="true">+</span>
        </button>
      </div>
    </div>
  );
}
