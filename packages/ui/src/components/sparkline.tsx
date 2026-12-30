/**
 * @registry
 * name="sparkline"
 * type="ui"
 * title="SteppedSparkline"
 * description="Zero-dependency stepped SVG sparkline with interactive pointer/keyboard scrubber, tabular-nums readout, and movement-aware stroke tokens."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";

export interface SparklinePoint {
  value: number;
  label?: string;
}

export interface SteppedSparklineProps
  extends React.HTMLAttributes<HTMLDivElement> {
  data: ReadonlyArray<number | SparklinePoint>;
  width?: number;
  height?: number;
  tone?: "accent" | "success" | "warning" | "danger" | "info" | "fg";
  showArea?: boolean;
  showBaseline?: boolean;
  showReadout?: boolean;
  unit?: string;
  interactive?: boolean;
  ariaLabel?: string;
}

const TONE_COLOR: Record<NonNullable<SteppedSparklineProps["tone"]>, string> = {
  accent: "var(--forma-accent)",
  success: "var(--forma-success)",
  warning: "var(--forma-warning)",
  danger: "var(--forma-danger)",
  info: "var(--forma-info)",
  fg: "var(--forma-fg)",
};

export function SteppedSparkline({
  data,
  width = 180,
  height = 44,
  tone = "accent",
  showArea = true,
  showBaseline = true,
  showReadout = true,
  unit = "",
  interactive = true,
  ariaLabel,
  className,
  ...props
}: SteppedSparklineProps) {
  const { theme } = useForma();
  const points = React.useMemo<SparklinePoint[]>(
    () =>
      data.map((entry, idx) =>
        typeof entry === "number"
          ? { value: entry, label: `T${String(idx + 1).padStart(2, "0")}` }
          : { value: entry.value, label: entry.label ?? `T${String(idx + 1).padStart(2, "0")}` },
      ),
    [data],
  );

  const [activeIdx, setActiveIdx] = React.useState<number | null>(null);
  const svgRef = React.useRef<SVGSVGElement | null>(null);

  const padY = 4;
  const innerH = Math.max(1, height - padY * 2);

  const stats = React.useMemo(() => {
    if (points.length === 0) {
      return { min: 0, max: 0, first: 0, last: 0, coords: [] as Array<{ x: number; y: number }> };
    }
    const vals = points.map((p) => p.value);
    const min = Math.min(...vals);
    const max = Math.max(...vals);
    const span = max - min;
    const coords = points.map((p, idx) => {
      const x =
        points.length === 1 ? width / 2 : (idx / (points.length - 1)) * width;
      const ratio = span === 0 ? 0.5 : (p.value - min) / span;
      const y = padY + innerH - ratio * innerH;
      return { x: Number(x.toFixed(2)), y: Number(y.toFixed(2)) };
    });
    return {
      min,
      max,
      first: points[0].value,
      last: points[points.length - 1].value,
      coords,
    };
  }, [innerH, padY, points, width]);

  const { linePath, areaPath } = React.useMemo(() => {
    const c = stats.coords;
    if (c.length === 0) return { linePath: "", areaPath: "" };
    if (c.length === 1) {
      const lp = `M 0 ${c[0].y} H ${width}`;
      return {
        linePath: lp,
        areaPath: `${lp} V ${height} H 0 Z`,
      };
    }
    let lp = `M ${c[0].x} ${c[0].y}`;
    for (let i = 1; i < c.length; i++) {
      lp += ` H ${c[i].x} V ${c[i].y}`;
    }
    const ap = `${lp} V ${height} H ${c[0].x} Z`;
    return { linePath: lp, areaPath: ap };
  }, [height, stats.coords, width]);

  const strokeColor = TONE_COLOR[tone];
  const strokeWidth = theme === "brutal" ? 3 : theme === "bauhaus" ? 2.5 : 2;
  const currentIdx =
    activeIdx !== null && activeIdx >= 0 && activeIdx < points.length
      ? activeIdx
      : points.length - 1;
  const activePoint = currentIdx >= 0 ? points[currentIdx] : null;
  const activeCoord = currentIdx >= 0 ? stats.coords[currentIdx] : null;
  const delta = activePoint ? activePoint.value - stats.first : 0;

  const updateFromPointer = (clientX: number) => {
    if (!interactive || points.length === 0 || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    if (rect.width <= 0) return;
    const rel = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    const idx = Math.round(rel * Math.max(0, points.length - 1));
    setActiveIdx(idx);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!interactive || points.length === 0) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setActiveIdx((prev) =>
        Math.min(points.length - 1, (prev ?? points.length - 1) + 1),
      );
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveIdx((prev) => Math.max(0, (prev ?? points.length - 1) - 1));
    } else if (e.key === "Home") {
      e.preventDefault();
      setActiveIdx(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActiveIdx(points.length - 1);
    }
  };

  const computedLabel =
    ariaLabel ??
    (points.length > 0
      ? `Stepped sparkline: min ${stats.min}${unit}, max ${stats.max}${unit}, latest ${stats.last}${unit}`
      : "Empty sparkline");

  return (
    <div
      className={cn("flex w-full min-w-0 max-w-full items-center gap-3", className)}
      {...props}
    >
      <div
        role="img"
        aria-label={computedLabel}
        tabIndex={interactive && points.length > 0 ? 0 : undefined}
        onKeyDown={handleKeyDown}
        onPointerMove={(e) => updateFromPointer(e.clientX)}
        onPointerDown={(e) => updateFromPointer(e.clientX)}
        onPointerLeave={() => setActiveIdx(null)}
        className={cn(
          "relative min-w-0 flex-1 overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--forma-focus-ring)]",
          theme === "brutal" &&
            "border-2 border-[var(--forma-border)] bg-[var(--forma-surface)] p-1",
          theme === "tui" && "bg-[var(--forma-bg)] px-1 py-0.5",
        )}
      >
        <svg
          ref={svgRef}
          viewBox={`0 0 ${width} ${height}`}
          preserveAspectRatio="none"
          aria-hidden="true"
          className="block w-full"
          style={{ height: `${height}px` }}
        >
          {showBaseline ? (
            <line
              x1="0"
              y1={height / 2}
              x2={width}
              y2={height / 2}
              stroke="var(--forma-border-subtle)"
              strokeWidth="1"
              strokeDasharray="3 3"
              vectorEffect="non-scaling-stroke"
            />
          ) : null}

          {showArea && areaPath ? (
            <path d={areaPath} fill={strokeColor} fillOpacity="0.1" />
          ) : null}

          {linePath ? (
            <path
              d={linePath}
              fill="none"
              stroke={strokeColor}
              strokeWidth={strokeWidth}
              strokeLinejoin="miter"
              vectorEffect="non-scaling-stroke"
            />
          ) : (
            <line
              x1="0"
              y1={height / 2}
              x2={width}
              y2={height / 2}
              stroke="var(--forma-muted)"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
          )}

          {activeCoord ? (
            <g>
              {activeIdx !== null ? (
                <line
                  x1={activeCoord.x}
                  y1="0"
                  x2={activeCoord.x}
                  y2={height}
                  stroke="var(--forma-fg)"
                  strokeWidth="1"
                  strokeDasharray="2 2"
                  vectorEffect="non-scaling-stroke"
                />
              ) : null}
              <rect
                x={Math.min(width - 5, Math.max(0, activeCoord.x - 2.5))}
                y={Math.min(height - 5, Math.max(0, activeCoord.y - 2.5))}
                width="5"
                height="5"
                fill={strokeColor}
                stroke="var(--forma-surface)"
                strokeWidth="1"
              />
            </g>
          ) : null}
        </svg>
      </div>

      {showReadout && activePoint ? (
        <div className="forma-mono forma-tabular flex min-w-[7ch] shrink-0 flex-col items-end leading-tight">
          <span className="text-xs font-bold text-[var(--forma-fg)]">
            {theme === "tui"
              ? `[${activePoint.value}${unit}]`
              : `${activePoint.value}${unit}`}
          </span>
          <span className="text-[10px] font-semibold text-[var(--forma-muted)]">
            {delta > 0 ? `+${delta.toFixed(delta % 1 === 0 ? 0 : 1)}` : delta < 0 ? `−${Math.abs(delta).toFixed(delta % 1 === 0 ? 0 : 1)}` : "0"}
            {activePoint.label ? ` · ${activePoint.label}` : ""}
          </span>
        </div>
      ) : null}
    </div>
  );
}
