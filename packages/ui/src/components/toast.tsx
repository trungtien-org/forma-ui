/**
 * @registry
 * name="toast"
 * type="ui"
 * title="Toast"
 * description="Live architectural notification stack with semantic status rails and dismiss controls."
 * dependencies=""
 * registryDependencies="forma-provider, forma-icons"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { CloseIcon } from "../icons/FormaIcon";
import { useForma } from "../provider/FormaProvider";

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  tone?: "info" | "success" | "warning" | "danger";
}

export interface ToastStackProps {
  items: ToastItem[];
  onDismiss: (id: string) => void;
  className?: string;
}

const TONE_BORDER: Record<NonNullable<ToastItem["tone"]>, string> = {
  info: "border-l-[var(--forma-info)]",
  success: "border-l-[var(--forma-success)]",
  warning: "border-l-[var(--forma-warning)]",
  danger: "border-l-[var(--forma-danger)]",
};

export function ToastStack({ items, onDismiss, className }: ToastStackProps) {
  if (items.length === 0) return null;
  return (
    <div
      aria-live="polite"
      className={cn(
        "fixed bottom-5 right-5 z-[60] flex w-[min(92vw,360px)] flex-col gap-2",
        className,
      )}
    >
      {items.map((item) => (
        <div
          key={item.id}
          className={cn(
            "forma-frame flex items-start justify-between gap-3 border-l-4 bg-[var(--forma-surface)] px-3.5 py-3",
            TONE_BORDER[item.tone ?? "info"],
          )}
        >
          <div className="min-w-0">
            <div className="forma-display text-xs font-bold uppercase tracking-[0.06em] text-[var(--forma-fg)]">
              {item.title}
            </div>
            {item.description ? (
              <div className="mt-0.5 text-xs text-[var(--forma-muted)]">
                {item.description}
              </div>
            ) : null}
          </div>
          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={() => onDismiss(item.id)}
            className="text-[var(--forma-muted)] hover:text-[var(--forma-fg)] cursor-pointer p-0.5"
          >
            <CloseIcon size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}

export function useFormaToast() {
  const [toasts, setToasts] = React.useState<ToastItem[]>([]);
  const { playSound } = useForma();

  const dismiss = React.useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const push = React.useCallback(
    (toast: Omit<ToastItem, "id">, durationMs = 3600) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      playSound(toast.tone === "danger" ? "alert" : "confirm");
      setToasts((prev) => [...prev.slice(-3), { ...toast, id }]);
      if (durationMs > 0) {
        window.setTimeout(() => {
          setToasts((prev) => prev.filter((item) => item.id !== id));
        }, durationMs);
      }
      return id;
    },
    [playSound],
  );

  return { toasts, push, dismiss };
}
