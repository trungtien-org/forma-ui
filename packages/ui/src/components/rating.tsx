/**
 * @registry
 * name="rating"
 * type="ui"
 * title="GeometricRating"
 * description="Bauhaus/Swiss geometric 1-5 rating selector using pure squares, circles, triangles, or calibration bars with full radiogroup keyboard navigation."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";

export type GeometricRatingShape = "square" | "circle" | "triangle" | "bar";

export interface GeometricRatingProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  max?: number;
  shape?: GeometricRatingShape;
  size?: "sm" | "md" | "lg";
  readOnly?: boolean;
  showValue?: boolean;
  ariaLabel?: string;
}

const SIZE_PX: Record<"sm" | "md" | "lg", number> = {
  sm: 14,
  md: 18,
  lg: 22,
};

function renderGlyph(
  shape: GeometricRatingShape,
  active: boolean,
  px: number,
  theme: string,
  tuiIndex?: number,
) {
  const fill = active
    ? theme === "poster"
      ? "var(--forma-secondary)"
      : "var(--forma-accent)"
    : "var(--forma-surface-alt)";
  const stroke =
    theme === "brutal" || theme === "bauhaus" || theme === "poster"
      ? "var(--forma-border)"
      : active
        ? "var(--forma-accent)"
        : "var(--forma-border-subtle)";
  const strokeWidth = theme === "brutal" ? 2.5 : theme === "bauhaus" ? 2 : 1.5;

  if (theme === "tui") {
    return (
      <span
        aria-hidden="true"
        className={cn(
          "forma-mono text-xs font-bold leading-none",
          active ? "text-[var(--forma-accent)]" : "text-[var(--forma-muted)] opacity-55",
        )}
        data-tui-slot={tuiIndex}
      >
        {active ? "[■]" : "[·]"}
      </span>
    );
  }

  // Optical compensation: circles and triangles get ~10% extra dimension vs squares
  const optical = shape === "circle" || shape === "triangle" ? px + 2 : px;

  if (shape === "circle") {
    return (
      <svg
        width={optical}
        height={optical}
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="block"
      >
        <circle
          cx="12"
          cy="12"
          r="9"
          fill={fill}
          stroke={stroke}
          strokeWidth={strokeWidth}
        />
      </svg>
    );
  }

  if (shape === "triangle") {
    return (
      <svg
        width={optical}
        height={optical}
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="block"
      >
        <polygon
          points="12,3 22,21 2,21"
          fill={fill}
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeLinejoin="miter"
        />
      </svg>
    );
  }

  if (shape === "bar") {
    return (
      <svg
        width={Math.max(8, Math.round(px * 0.55))}
        height={px + 4}
        viewBox="0 0 12 24"
        aria-hidden="true"
        className="block"
      >
        <rect
          x="1"
          y="2"
          width="10"
          height="20"
          fill={fill}
          stroke={stroke}
          strokeWidth={strokeWidth}
        />
      </svg>
    );
  }

  return (
    <svg
      width={px}
      height={px}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="block"
    >
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
      />
    </svg>
  );
}

export function GeometricRating({
  value: controlledValue,
  defaultValue = 0,
  onValueChange,
  max = 5,
  shape = "square",
  size = "md",
  readOnly = false,
  showValue = true,
  ariaLabel = "Rating",
  className,
  ...props
}: GeometricRatingProps) {
  const { theme, playSound } = useForma();
  const [uncontrolled, setUncontrolled] = React.useState(
    Math.min(max, Math.max(0, defaultValue)),
  );
  const [hoverVal, setHoverVal] = React.useState<number | null>(null);
  const itemRefs = React.useRef<Array<HTMLButtonElement | null>>([]);

  const current = Math.min(max, Math.max(0, controlledValue ?? uncontrolled));
  const displayed = hoverVal ?? current;
  const px = SIZE_PX[size];

  const selectRating = (next: number) => {
    if (readOnly) return;
    const clamped = Math.min(max, Math.max(1, next));
    if (controlledValue === undefined) setUncontrolled(clamped);
    playSound("keyClick");
    onValueChange?.(clamped);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (readOnly) return;
    if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      e.preventDefault();
      const next = Math.min(max, (current || 0) + 1);
      selectRating(next);
      itemRefs.current[next - 1]?.focus();
    } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      e.preventDefault();
      const next = Math.max(1, (current || 1) - 1);
      selectRating(next);
      itemRefs.current[next - 1]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      selectRating(1);
      itemRefs.current[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      selectRating(max);
      itemRefs.current[max - 1]?.focus();
    } else if (/^[1-9]$/.test(e.key)) {
      const n = Number(e.key);
      if (n <= max) {
        e.preventDefault();
        selectRating(n);
        itemRefs.current[n - 1]?.focus();
      }
    }
  };

  const slots = Array.from({ length: max }, (_, idx) => idx + 1);

  return (
    <div
      className={cn("inline-flex items-center gap-3", className)}
      onMouseLeave={() => setHoverVal(null)}
      {...props}
    >
      {readOnly ? (
        <div
          role="img"
          aria-label={`${current} out of ${max}`}
          className="inline-flex items-center gap-1.5"
        >
          {slots.map((n) => (
            <span key={n} className="inline-flex items-center justify-center">
              {renderGlyph(shape, n <= current, px, theme, n)}
            </span>
          ))}
        </div>
      ) : (
        <div
          role="radiogroup"
          aria-label={ariaLabel}
          className="inline-flex items-center gap-1.5"
        >
          {slots.map((n, idx) => {
            const checked = current === n;
            const tabIdx = current === 0 ? (n === 1 ? 0 : -1) : checked ? 0 : -1;
            return (
              <button
                key={n}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                type="button"
                role="radio"
                aria-checked={checked}
                aria-label={`${n} of ${max}`}
                tabIndex={tabIdx}
                onClick={() => selectRating(n)}
                onMouseEnter={() => {
                  if (
                    typeof window !== "undefined" &&
                    typeof window.matchMedia === "function" &&
                    !window.matchMedia("(hover: hover) and (pointer: fine)").matches
                  ) {
                    return;
                  }
                  setHoverVal(n);
                }}
                onKeyDown={handleKeyDown}
                className={cn(
                  "forma-touch-target inline-flex cursor-pointer items-center justify-center p-0.5 transition-transform duration-[var(--forma-dur-fast)] ease-[var(--forma-ease-out)] active:scale-[0.94] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--forma-focus-ring)]",
                  theme === "brutal" &&
                    n <= displayed &&
                    "drop-shadow-[2px_2px_0px_#000000]",
                )}
              >
                {renderGlyph(shape, n <= displayed, px, theme, n)}
              </button>
            );
          })}
        </div>
      )}

      {showValue ? (
        <span className="forma-mono forma-tabular min-w-[4.5ch] text-xs font-bold text-[var(--forma-fg)]">
          {displayed} / {max}
        </span>
      ) : null}
    </div>
  );
}
