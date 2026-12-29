/**
 * @registry
 * name="resizable"
 * type="ui"
 * title="Resizable"
 * description="Pointer-draggable and keyboard-adjustable Swiss architectural split pane with live ratio telemetry."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface ResizableProps extends React.HTMLAttributes<HTMLDivElement> {
  first: React.ReactNode;
  second: React.ReactNode;
  defaultRatio?: number; // percentage 20..80
  minRatio?: number;
  maxRatio?: number;
  showTelemetry?: boolean;
}

export function Resizable({
  first,
  second,
  defaultRatio = 45,
  minRatio = 20,
  maxRatio = 80,
  showTelemetry = true,
  className,
  ...props
}: ResizableProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [ratio, setRatio] = React.useState(defaultRatio);
  const [dragging, setDragging] = React.useState(false);

  const clamp = (v: number) => Math.min(maxRatio, Math.max(minRatio, v));

  React.useEffect(() => {
    if (!dragging) return;
    const onMove = (e: PointerEvent) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect || rect.width <= 0) return;
      const pct = ((e.clientX - rect.left) / rect.width) * 100;
      setRatio(clamp(Math.round(pct)));
    };
    const onUp = () => setDragging(false);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [dragging, minRatio, maxRatio]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "forma-frame relative flex min-h-[160px] w-full overflow-hidden bg-[var(--forma-surface)] select-none",
        className,
      )}
      {...props}
    >
      <div className="min-w-0 overflow-auto p-3" style={{ width: `${ratio}%` }}>
        {first}
      </div>

      <div
        role="separator"
        aria-orientation="vertical"
        aria-valuenow={ratio}
        aria-valuemin={minRatio}
        aria-valuemax={maxRatio}
        tabIndex={0}
        onPointerDown={() => setDragging(true)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            setRatio((r) => clamp(r - 5));
          } else if (e.key === "ArrowRight") {
            e.preventDefault();
            setRatio((r) => clamp(r + 5));
          }
        }}
        className={cn(
          "group relative flex w-3 shrink-0 cursor-col-resize items-center justify-center border-x border-[var(--forma-border)] bg-[var(--forma-surface-alt)] transition-colors",
          dragging && "bg-[var(--forma-accent)]",
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            "h-8 w-0.5 bg-[var(--forma-fg)]",
            dragging && "bg-[var(--forma-accent-fg)]",
          )}
        />
      </div>

      <div
        className="min-w-0 flex-1 overflow-auto p-3"
        style={{ width: `${100 - ratio}%` }}
      >
        {second}
      </div>

      {showTelemetry ? (
        <div className="forma-mono forma-tabular pointer-events-none absolute bottom-1.5 right-2 border border-[var(--forma-border)] bg-[var(--forma-bg)] px-1.5 py-0.5 text-[11px] font-bold text-[var(--forma-muted)]">
          {ratio}% / {100 - ratio}%
        </div>
      ) : null}
    </div>
  );
}
