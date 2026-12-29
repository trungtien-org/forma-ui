/**
 * @registry
 * name="hold-button"
 * type="ui"
 * title="HoldButton"
 * description="Press-and-hold confirmation button with a sharp linear geometric fill gauge for irreversible or high-stakes actions."
 * dependencies=""
 * registryDependencies="forma-provider, button"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";
import { buttonVariants, type ButtonProps } from "./button";

export interface HoldButtonProps extends Omit<ButtonProps, "onClick"> {
  durationMs?: number;
  onConfirm?: () => void;
  holdingLabel?: string;
  confirmedLabel?: string;
}

export function HoldButton({
  className,
  variant = "danger",
  size = "md",
  durationMs = 1200,
  onConfirm,
  holdingLabel = "HOLDING…",
  confirmedLabel = "CONFIRMED ✓",
  children,
  disabled,
  silent = false,
  ...props
}: HoldButtonProps) {
  const { playSound } = useForma();
  const [progress, setProgress] = React.useState(0);
  const [holding, setHolding] = React.useState(false);
  const [confirmed, setConfirmed] = React.useState(false);
  const rafRef = React.useRef<number | null>(null);
  const startRef = React.useRef<number>(0);

  const cancelHold = React.useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setHolding(false);
    setProgress(0);
  }, []);

  React.useEffect(() => cancelHold, [cancelHold]);

  const startHold = () => {
    if (disabled || holding) return;
    setConfirmed(false);
    setHolding(true);
    if (!silent) playSound("keyClick");
    startRef.current = performance.now();

    const step = (now: number) => {
      const pct = Math.min(100, ((now - startRef.current) / durationMs) * 100);
      setProgress(pct);
      if (pct >= 100) {
        rafRef.current = null;
        setHolding(false);
        setConfirmed(true);
        setProgress(0);
        if (!silent) playSound("confirm");
        onConfirm?.();
        window.setTimeout(() => setConfirmed(false), 1600);
      } else {
        rafRef.current = requestAnimationFrame(step);
      }
    };
    rafRef.current = requestAnimationFrame(step);
  };

  return (
    <button
      type="button"
      disabled={disabled}
      onPointerDown={startHold}
      onPointerUp={cancelHold}
      onPointerLeave={cancelHold}
      onPointerCancel={cancelHold}
      onKeyDown={(e) => {
        if ((e.key === " " || e.key === "Enter") && !e.repeat) {
          e.preventDefault();
          startHold();
        }
      }}
      onKeyUp={(e) => {
        if (e.key === " " || e.key === "Enter") {
          e.preventDefault();
          cancelHold();
        }
      }}
      className={cn(
        buttonVariants({ variant: confirmed ? "secondary" : variant, size }),
        "relative overflow-hidden select-none forma-mono",
        confirmed && "!bg-[var(--forma-success)] !text-white",
        className,
      )}
      aria-label={
        holding
          ? `${holdingLabel} ${Math.round(progress)}%`
          : undefined
      }
      {...props}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 bg-black/30"
        style={{ width: `${progress}%` }}
      />
      <span className="relative z-10 inline-flex items-center gap-2">
        {confirmed ? (
          confirmedLabel
        ) : holding ? (
          <>
            <span>{holdingLabel}</span>
            <span className="forma-tabular text-[11px]">
              {Math.round(progress)}%
            </span>
          </>
        ) : (
          children
        )}
      </span>
    </button>
  );
}
