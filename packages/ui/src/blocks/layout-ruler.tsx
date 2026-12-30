/**
 * @registry
 * name="layout-ruler"
 * type="block"
 * title="LayoutRuler"
 * description="Interactive Swiss architectural grid and caliper ruler for inspecting asymmetric column spans, gutters, and 4px/8px baseline rhythm."
 * dependencies=""
 * registryDependencies="forma-provider, segmented-control"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { SegmentedControl } from "../components/segmented-control";

export interface LayoutRulerProps {
  locale?: "en" | "vi";
  defaultColumns?: 6 | 8 | 12;
  defaultSplit?: number;
  className?: string;
}

export function LayoutRuler({
  locale = "en",
  defaultColumns = 12,
  defaultSplit = 8,
  className,
}: LayoutRulerProps) {
  const [columns, setColumns] = React.useState<6 | 8 | 12>(defaultColumns);
  const [split, setSplit] = React.useState<number>(Math.min(defaultSplit, defaultColumns - 2));
  const [gutter, setGutter] = React.useState<8 | 16 | 24>(16);

  React.useEffect(() => {
    setSplit((prev) => Math.max(2, Math.min(prev, columns - 2)));
  }, [columns]);

  const secondaryCols = Math.max(1, columns - split);
  const primaryPct = Math.round((split / columns) * 100);
  const secondaryPct = 100 - primaryPct;

  return (
    <div
      className={cn(
        "forma-surface flex flex-col bg-[var(--forma-surface)]",
        className,
      )}
    >
      {/* Header & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--forma-border-subtle)] px-4 py-3.5 sm:px-5">
        <div className="flex flex-col gap-0.5">
          <span className="forma-mono text-xs font-semibold text-[var(--forma-accent)]">
            {locale === "vi" ? "THƯỚC ĐO LƯỚI BẤT ĐỐI XỨNG" : "ASYMMETRIC GRID CALIPER"}
          </span>
          <span className="forma-mono forma-tabular text-xs text-[var(--forma-muted)]">
            {columns} {locale === "vi" ? "cột" : "cols"} · {split} + {secondaryCols} ({primaryPct}% / {secondaryPct}%) · {locale === "vi" ? "rãnh" : "gutter"} {gutter}px
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <SegmentedControl
            size="sm"
            ariaLabel={locale === "vi" ? "Số cột lưới" : "Grid columns"}
            value={String(columns)}
            onValueChange={(v) => setColumns(Number(v) as 6 | 8 | 12)}
            options={[
              { value: "6", label: "6 col" },
              { value: "8", label: "8 col" },
              { value: "12", label: "12 col" },
            ]}
          />
          <SegmentedControl
            size="sm"
            ariaLabel={locale === "vi" ? "Rãnh cột" : "Column gutter"}
            value={String(gutter)}
            onValueChange={(v) => setGutter(Number(v) as 8 | 16 | 24)}
            options={[
              { value: "8", label: "8px" },
              { value: "16", label: "16px" },
              { value: "24", label: "24px" },
            ]}
          />
        </div>
      </div>

      {/* Top Caliper Ruler SVG */}
      <div className="border-b border-[var(--forma-border-subtle)] bg-[var(--forma-surface-alt)] px-4 py-2 sm:px-5">
        <svg
          viewBox="0 0 600 22"
          className="w-full h-5 block text-[var(--forma-muted)]"
          aria-hidden="true"
        >
          <line x1="0" y1="21" x2="600" y2="21" stroke="currentColor" strokeOpacity="0.4" />
          {Array.from({ length: columns * 2 + 1 }).map((_, idx) => {
            const x = (idx / (columns * 2)) * 600;
            const major = idx % 2 === 0;
            return (
              <line
                key={idx}
                x1={x}
                y1={major ? 4 : 12}
                x2={x}
                y2={21}
                stroke={major ? "var(--forma-accent)" : "currentColor"}
                strokeOpacity={major ? 0.85 : 0.4}
                strokeWidth={major ? 1.25 : 1}
              />
            );
          })}
        </svg>
        <div
          className="grid mt-1 forma-mono forma-tabular text-[11px] text-[var(--forma-muted)]"
          style={{
            gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
            gap: `${Math.min(gutter, 12)}px`,
          }}
        >
          {Array.from({ length: columns }).map((_, idx) => (
            <span key={idx} className="text-center">
              {String(idx + 1).padStart(2, "0")}
            </span>
          ))}
        </div>
      </div>

      {/* Interactive Column Preview */}
      <div className="p-4 sm:p-5 flex flex-col gap-4">
        <div
          className="grid"
          style={{
            gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
            gap: `${gutter}px`,
          }}
        >
          <div
            className="border border-[var(--forma-border)] bg-[var(--forma-surface-alt)] p-3.5 min-h-[88px] flex flex-col justify-between"
            style={{ gridColumn: `span ${split} / span ${split}` }}
          >
            <span className="forma-mono text-xs font-semibold text-[var(--forma-accent)]">
              {locale === "vi" ? "KHỐI CHÍNH" : "PRIMARY FIELD"}
            </span>
            <span className="forma-display text-lg font-bold text-[var(--forma-fg)]">
              {split}/{columns} · {primaryPct}%
            </span>
          </div>

          <div
            className="border border-[var(--forma-border-subtle)] bg-[var(--forma-bg)] p-3.5 min-h-[88px] flex flex-col justify-between"
            style={{ gridColumn: `span ${secondaryCols} / span ${secondaryCols}` }}
          >
            <span className="forma-mono text-xs font-semibold text-[var(--forma-muted)]">
              {locale === "vi" ? "CỘT PHỤ" : "MARGINAL"}
            </span>
            <span className="forma-display text-lg font-bold text-[var(--forma-fg)]">
              {secondaryCols}/{columns} · {secondaryPct}%
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <label
            htmlFor="forma-layoutruler-split"
            className="text-xs text-[var(--forma-muted)]"
          >
            {locale === "vi"
              ? "Kéo để đổi điểm chia bất đối xứng:"
              : "Drag to adjust asymmetric split:"}
          </label>
          <input
            id="forma-layoutruler-split"
            type="range"
            min={2}
            max={columns - 2}
            step={1}
            value={split}
            onChange={(e) => setSplit(Number(e.target.value))}
            className="w-48 max-w-full accent-[var(--forma-accent)] cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}
