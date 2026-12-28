/**
 * @registry
 * name="bauhaus-badge-matrix"
 * type="block"
 * title="BauhausBadgeMatrix"
 * description="Kandinsky 1923 Color-Shape Triad (Yellow Triangle, Red Square, Blue Circle) interactive status matrix for Bauhaus and Swiss editorial dashboards."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import { cn } from "../lib/cn";

export interface BauhausCell {
  id: string;
  shape: "triangle" | "square" | "circle";
  label: string;
  value: string;
  caption?: string;
}

export interface BauhausBadgeMatrixProps {
  cells?: BauhausCell[];
  className?: string;
}

const DEFAULT_CELLS: BauhausCell[] = [
  {
    id: "tri",
    shape: "triangle",
    label: "KINETIC ENERGY",
    value: "60 FPS",
    caption: "Yellow · Triangle",
  },
  {
    id: "sq",
    shape: "square",
    label: "GRID PRECISION",
    value: "12 COL",
    caption: "Red · Square",
  },
  {
    id: "cir",
    shape: "circle",
    label: "HARMONIC SCALE",
    value: "√2 DIN",
    caption: "Blue · Circle",
  },
];

export function BauhausBadgeMatrix({
  cells = DEFAULT_CELLS,
  className,
}: BauhausBadgeMatrixProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 sm:grid-cols-3 gap-[var(--forma-gap)]",
        className,
      )}
    >
      {cells.map((cell) => (
        <div
          key={cell.id}
          className="forma-frame flex items-center gap-4 p-4 bg-[var(--forma-surface)]"
        >
          <svg
            width="44"
            height="44"
            viewBox="0 0 44 44"
            aria-hidden="true"
            className="shrink-0"
          >
            {cell.shape === "triangle" ? (
              <polygon
                points="22,4 40,38 4,38"
                fill="#f2c200"
                stroke="#141414"
                strokeWidth="2.5"
              />
            ) : cell.shape === "square" ? (
              <rect
                x="6"
                y="6"
                width="32"
                height="32"
                fill="#d62828"
                stroke="#141414"
                strokeWidth="2.5"
              />
            ) : (
              <circle
                cx="22"
                cy="22"
                r="16"
                fill="#1d4ed8"
                stroke="#141414"
                strokeWidth="2.5"
              />
            )}
          </svg>
          <div className="min-w-0">
            <div className="forma-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--forma-muted)]">
              {cell.label}
            </div>
            <div className="forma-display text-2xl font-bold text-[var(--forma-fg)]">
              {cell.value}
            </div>
            {cell.caption ? (
              <div className="forma-mono text-[10px] text-[var(--forma-muted)]">
                {cell.caption}
              </div>
            ) : null}
          </div>
        </div>
      ))}
    </div>
  );
}
