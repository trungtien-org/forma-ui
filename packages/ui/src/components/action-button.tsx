/**
 * @registry
 * name="action-button"
 * type="ui"
 * title="ActionButton"
 * description="Stateful architectural action button transitioning cleanly through idle, loading, success, and error phases with mechanical acoustics."
 * dependencies=""
 * registryDependencies="forma-provider, button"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";
import { buttonVariants, type ButtonProps } from "./button";

export type ActionButtonState = "idle" | "loading" | "success" | "error";

export interface ActionButtonProps
  extends Omit<ButtonProps, "onClick"> {
  state?: ActionButtonState;
  onAction?: () => void | Promise<void>;
  loadingLabel?: string;
  successLabel?: string;
  errorLabel?: string;
  resetAfterMs?: number;
}

export function ActionButton({
  className,
  variant = "primary",
  size = "md",
  state: controlledState,
  onAction,
  loadingLabel = "EXECUTING…",
  successLabel = "DONE ✓",
  errorLabel = "FAILED ×",
  resetAfterMs = 1800,
  children,
  disabled,
  silent = false,
  ...props
}: ActionButtonProps) {
  const { playSound } = useForma();
  const [internalState, setInternalState] =
    React.useState<ActionButtonState>("idle");
  const timerRef = React.useRef<number | null>(null);

  const state = controlledState ?? internalState;

  React.useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleClick = async () => {
    if (disabled || state === "loading") return;
    if (!silent) playSound("keyClick");
    if (!onAction) return;

    if (controlledState === undefined) {
      setInternalState("loading");
    }
    try {
      await onAction();
      if (!silent) playSound("confirm");
      if (controlledState === undefined) {
        setInternalState("success");
        timerRef.current = window.setTimeout(
          () => setInternalState("idle"),
          resetAfterMs,
        );
      }
    } catch {
      if (!silent) playSound("alert");
      if (controlledState === undefined) {
        setInternalState("error");
        timerRef.current = window.setTimeout(
          () => setInternalState("idle"),
          resetAfterMs,
        );
      }
    }
  };

  const resolvedVariant =
    state === "error" ? "danger" : state === "success" ? "secondary" : variant;

  return (
    <button
      type="button"
      disabled={disabled || state === "loading"}
      data-state={state}
      onClick={handleClick}
      className={cn(
        buttonVariants({ variant: resolvedVariant, size }),
        "relative overflow-hidden forma-mono",
        state === "success" && "!bg-[var(--forma-success)] !text-white",
        className,
      )}
      {...props}
    >
      {state === "loading" ? (
        <>
          <span
            aria-hidden="true"
            className="inline-block h-3 w-3 border-2 border-current border-t-transparent animate-spin"
          />
          <span>{loadingLabel}</span>
        </>
      ) : state === "success" ? (
        <span>{successLabel}</span>
      ) : state === "error" ? (
        <span>{errorLabel}</span>
      ) : (
        children
      )}
    </button>
  );
}
