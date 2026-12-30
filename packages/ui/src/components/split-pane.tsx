/**
 * @registry
 * name="split-pane"
 * type="ui"
 * title="SplitPane"
 * description="Grid-snapping two-pane layout with pointer drag, keyboard arrow/Home/End control, double-click reset, and automatic single-column mobile collapse."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";

export interface SplitPaneProps extends React.HTMLAttributes<HTMLDivElement> {
  primary: React.ReactNode;
  secondary: React.ReactNode;
  orientation?: "horizontal" | "vertical";
  ratio?: number;
  defaultRatio?: number;
  onRatioChange?: (ratio: number) => void;
  minRatio?: number;
  maxRatio?: number;
  step?: number;
  snapColumns?: number;
  collapseBelow?: number;
  showColumnBadge?: boolean;
  primaryLabel?: string;
  secondaryLabel?: string;
}

export function SplitPane({
  primary,
  secondary,
  orientation = "horizontal",
  ratio: controlledRatio,
  defaultRatio = 50,
  onRatioChange,
  minRatio = 20,
  maxRatio = 80,
  step,
  snapColumns,
  collapseBelow = 640,
  showColumnBadge = true,
  primaryLabel = "Primary pane",
  secondaryLabel = "Secondary pane",
  className,
  ...props
}: SplitPaneProps) {
  const { theme, playSound } = useForma();
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const [uncontrolledRatio, setUncontrolledRatio] = React.useState(defaultRatio);
  const [dragging, setDragging] = React.useState(false);
  const [isCollapsed, setIsCollapsed] = React.useState(false);

  const clampAndSnap = React.useCallback(
    (raw: number) => {
      let next = Math.min(maxRatio, Math.max(minRatio, raw));
      if (snapColumns && snapColumns >= 2) {
        const colStep = 100 / snapColumns;
        next = Math.round(next / colStep) * colStep;
        next = Math.min(maxRatio, Math.max(minRatio, next));
      }
      return Number(next.toFixed(1));
    },
    [maxRatio, minRatio, snapColumns],
  );

  const ratio = clampAndSnap(controlledRatio ?? uncontrolledRatio);
  const effectiveStep =
    step ?? (snapColumns && snapColumns >= 2 ? 100 / snapColumns : 5);

  const commitRatio = React.useCallback(
    (raw: number) => {
      const next = clampAndSnap(raw);
      if (controlledRatio === undefined) setUncontrolledRatio(next);
      onRatioChange?.(next);
    },
    [clampAndSnap, controlledRatio, onRatioChange],
  );

  React.useEffect(() => {
    if (
      orientation !== "horizontal" ||
      collapseBelow <= 0 ||
      typeof ResizeObserver === "undefined" ||
      !containerRef.current
    ) {
      setIsCollapsed(false);
      return;
    }
    const checkWidth = (w: number) => {
      if (w > 0) setIsCollapsed(w < collapseBelow);
    };
    checkWidth(containerRef.current.getBoundingClientRect().width);
    const ro = new ResizeObserver((entries) => {
      const w = entries[0]?.contentRect.width ?? 0;
      checkWidth(w);
    });
    ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, [collapseBelow, orientation]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    if (orientation === "horizontal") {
      if (rect.width <= 0) return;
      commitRatio(((e.clientX - rect.left) / rect.width) * 100);
    } else {
      if (rect.height <= 0) return;
      commitRatio(((e.clientY - rect.top) / rect.height) * 100);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const decKey = orientation === "horizontal" ? "ArrowLeft" : "ArrowUp";
    const incKey = orientation === "horizontal" ? "ArrowRight" : "ArrowDown";
    if (e.key === decKey) {
      e.preventDefault();
      commitRatio(ratio - effectiveStep);
    } else if (e.key === incKey) {
      e.preventDefault();
      commitRatio(ratio + effectiveStep);
    } else if (e.key === "Home") {
      e.preventDefault();
      commitRatio(minRatio);
    } else if (e.key === "End") {
      e.preventDefault();
      commitRatio(maxRatio);
    } else if (e.key === "Enter") {
      e.preventDefault();
      playSound("keyClick");
      commitRatio(defaultRatio);
    }
  };

  const colBadgeText = React.useMemo(() => {
    if (snapColumns && snapColumns >= 2) {
      const firstCols = Math.round((ratio / 100) * snapColumns);
      const secondCols = Math.max(0, snapColumns - firstCols);
      return `${firstCols} / ${secondCols} COL`;
    }
    const a = Math.round(ratio);
    return `${a}% / ${100 - a}%`;
  }, [ratio, snapColumns]);

  const isHorizontal = orientation === "horizontal";
  const stacked = isHorizontal && isCollapsed;

  return (
    <div
      className={cn(
        "flex w-full min-w-0 flex-col rounded-[var(--forma-radius)] bg-[var(--forma-surface)] border-[var(--forma-border-width)] border-[var(--forma-border)]",
        theme === "brutal" && "border-[3px] shadow-[6px_6px_0px_#000000]",
        theme === "tui" && "bg-[var(--forma-bg)]",
        className,
      )}
      {...props}
    >
      <div
        ref={containerRef}
        className={cn(
          "flex w-full min-w-0 flex-1 overflow-hidden",
          stacked
            ? "flex-col"
            : isHorizontal
              ? "flex-row"
              : "flex-col min-h-[260px]",
        )}
      >
        <section
          aria-label={primaryLabel}
          className="min-w-0 min-h-0 overflow-auto"
          style={
            stacked
              ? undefined
              : isHorizontal
                ? { flexBasis: `${ratio}%`, flexGrow: 0, flexShrink: 0 }
                : { flexBasis: `${ratio}%`, flexGrow: 0, flexShrink: 0 }
          }
        >
          {primary}
        </section>

        {stacked ? (
          <div
            aria-hidden="true"
            className="h-px w-full shrink-0 bg-[var(--forma-border-subtle)]"
          />
        ) : (
          <div
            role="separator"
            tabIndex={0}
            data-dragging={dragging ? "true" : undefined}
            aria-label="Resize panes"
            aria-orientation={isHorizontal ? "vertical" : "horizontal"}
            aria-valuenow={Math.round(ratio)}
            aria-valuemin={minRatio}
            aria-valuemax={maxRatio}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture?.(e.pointerId);
              setDragging(true);
            }}
            onPointerMove={handlePointerMove}
            onPointerUp={(e) => {
              e.currentTarget.releasePointerCapture?.(e.pointerId);
              setDragging(false);
            }}
            onPointerCancel={() => setDragging(false)}
            onDoubleClick={() => {
              playSound("keyClick");
              commitRatio(defaultRatio);
            }}
            onKeyDown={handleKeyDown}
            className={cn(
              "group relative flex shrink-0 select-none items-center justify-center bg-[var(--forma-surface-alt)] transition-colors duration-[var(--forma-dur-fast)] ease-[var(--forma-ease-out)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--forma-focus-ring)]",
              isHorizontal
                ? "w-3 cursor-col-resize border-x border-[var(--forma-border-subtle)]"
                : "h-3 cursor-row-resize border-y border-[var(--forma-border-subtle)]",
              theme === "brutal" &&
                (isHorizontal
                  ? "w-3.5 border-x-[3px] border-[var(--forma-border)]"
                  : "h-3.5 border-y-[3px] border-[var(--forma-border)]"),
              theme === "bauhaus" && "border-[var(--forma-border)]",
              theme === "tui" && "bg-[var(--forma-bg)] border-[var(--forma-border)]",
              theme === "poster" && "border-[var(--forma-secondary)]",
              dragging && "bg-[var(--forma-accent)]",
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "block transition-transform duration-[var(--forma-dur-fast)] ease-[var(--forma-ease-out)]",
                isHorizontal ? "h-8 w-1" : "h-1 w-8",
                dragging
                  ? "scale-90 bg-[var(--forma-accent-fg)]"
                  : theme === "tui"
                    ? "bg-[var(--forma-accent)]"
                    : theme === "bauhaus"
                      ? "bg-[var(--forma-secondary)] group-hover:bg-[var(--forma-tertiary)]"
                      : "bg-[var(--forma-muted)] group-hover:bg-[var(--forma-accent)]",
              )}
            />
          </div>
        )}

        <section
          aria-label={secondaryLabel}
          className="min-w-0 min-h-0 flex-1 overflow-auto"
        >
          {secondary}
        </section>
      </div>

      {showColumnBadge ? (
        <div className="forma-mono forma-tabular flex items-center justify-between border-t border-[var(--forma-border-subtle)] bg-[var(--forma-surface-alt)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--forma-muted)]">
          <span>
            {stacked
              ? "STACKED · MOBILE"
              : isHorizontal
                ? "SPLIT · HORIZONTAL"
                : "SPLIT · VERTICAL"}
          </span>
          <span className="text-[var(--forma-fg)]">{colBadgeText}</span>
        </div>
      ) : null}
    </div>
  );
}
