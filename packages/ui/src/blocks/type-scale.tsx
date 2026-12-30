/**
 * @registry
 * name="type-scale"
 * type="block"
 * title="TypeScale"
 * description="Interactive typographic scale specimen with harmonic ratios (DIN √2, Perfect Fourth, Major Third), live Vietnamese diacritic preview, and computed px/rem/line-height telemetry."
 * dependencies=""
 * registryDependencies="forma-provider, input, segmented-control"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { Input } from "../components/input";
import { SegmentedControl } from "../components/segmented-control";

export type TypeScaleRatioId = "din" | "fourth" | "third" | "minor";

const RATIOS: Record<
  TypeScaleRatioId,
  { label: string; labelVi: string; ratio: number }
> = {
  din: { label: "DIN √2 (1.414)", labelVi: "DIN √2 (1.414)", ratio: Math.SQRT2 },
  fourth: { label: "4:3 (1.333)", labelVi: "Bậc 4 (1.333)", ratio: 4 / 3 },
  third: { label: "5:4 (1.250)", labelVi: "Bậc 3 (1.250)", ratio: 1.25 },
  minor: { label: "6:5 (1.200)", labelVi: "Nhỏ (1.200)", ratio: 1.2 },
};

const STEPS = [
  { id: "display", power: 3, roleEn: "Display", roleVi: "Tiêu đề áp phích", lineHeight: 1.08, font: "display" as const },
  { id: "h1", power: 2, roleEn: "Heading 1", roleVi: "Tiêu đề mục", lineHeight: 1.15, font: "display" as const },
  { id: "h2", power: 1, roleEn: "Heading 2", roleVi: "Tiêu đề phụ", lineHeight: 1.24, font: "display" as const },
  { id: "body", power: 0, roleEn: "Body", roleVi: "Nội dung đọc", lineHeight: 1.6, font: "body" as const },
  { id: "meta", power: -0.5, roleEn: "Caption / Index", roleVi: "Chú thích / Chỉ mục", lineHeight: 1.45, font: "mono" as const },
];

export interface TypeScaleProps {
  locale?: "en" | "vi";
  defaultRatio?: TypeScaleRatioId;
  defaultBaseSize?: number;
  defaultSample?: string;
  className?: string;
}

export function TypeScale({
  locale = "en",
  defaultRatio = "din",
  defaultBaseSize = 16,
  defaultSample,
  className,
}: TypeScaleProps) {
  const [ratioId, setRatioId] = React.useState<TypeScaleRatioId>(defaultRatio);
  const [baseSize, setBaseSize] = React.useState<number>(defaultBaseSize);
  const [sample, setSample] = React.useState<string>(
    defaultSample ??
      (locale === "vi"
        ? "Kiến trúc chữ Việt rõ dấu — Ế, Ộ, Ữ, Ẫ, Đ"
        : "Structured form & kinetic rhythm — Zürich 1957"),
  );

  React.useEffect(() => {
    if (defaultSample !== undefined) return;
    setSample((prev) => {
      const enDefault = "Structured form & kinetic rhythm — Zürich 1957";
      const viDefault = "Kiến trúc chữ Việt rõ dấu — Ế, Ộ, Ữ, Ẫ, Đ";
      if (prev === enDefault || prev === viDefault) {
        return locale === "vi" ? viDefault : enDefault;
      }
      return prev;
    });
  }, [locale, defaultSample]);

  const activeRatio = RATIOS[ratioId];

  return (
    <div
      className={cn(
        "forma-surface flex flex-col bg-[var(--forma-surface)]",
        className,
      )}
    >
      {/* Controls bar */}
      <div className="flex flex-col gap-3 border-b border-[var(--forma-border-subtle)] px-4 py-3.5 sm:px-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-col gap-0.5">
            <span className="forma-mono text-xs font-semibold text-[var(--forma-accent)]">
              {locale === "vi" ? "THANG CỠ CHỮ HÀI HÒA" : "HARMONIC TYPE SCALE"}
            </span>
            <span className="text-xs text-[var(--forma-muted)]">
              {locale === "vi"
                ? `Cỡ gốc ${baseSize}px · Tỷ lệ ${activeRatio.ratio.toFixed(3)} · Không cắt dấu tiếng Việt`
                : `Base ${baseSize}px · Ratio ${activeRatio.ratio.toFixed(3)} · Full EN/VI diacritic clearance`}
            </span>
          </div>

          <div className="max-w-full overflow-x-auto">
            <SegmentedControl
              size="sm"
              ariaLabel={locale === "vi" ? "Tỷ lệ thang chữ" : "Type scale ratio"}
              value={ratioId}
              onValueChange={setRatioId}
              options={(Object.keys(RATIOS) as TypeScaleRatioId[]).map((id) => ({
                value: id,
                label: locale === "vi" ? RATIOS[id].labelVi : RATIOS[id].label,
              }))}
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="flex-1 min-w-0">
            <Input
              aria-label={locale === "vi" ? "Văn bản thử thang chữ" : "Type specimen text"}
              value={sample}
              onChange={(e) => setSample(e.target.value)}
              placeholder={
                locale === "vi" ? "Nhập tiêu đề hoặc câu tiếng Việt…" : "Type any specimen phrase…"
              }
            />
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <label
              htmlFor="forma-typescale-base"
              className="forma-mono text-xs text-[var(--forma-muted)] whitespace-nowrap"
            >
              {locale === "vi" ? "Gốc" : "Base"}: {baseSize}px
            </label>
            <input
              id="forma-typescale-base"
              type="range"
              min={14}
              max={19}
              step={1}
              value={baseSize}
              onChange={(e) => setBaseSize(Number(e.target.value))}
              className="w-24 accent-[var(--forma-accent)] cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Specimen rows */}
      <div className="divide-y divide-[var(--forma-border-subtle)]">
        {STEPS.map((step) => {
          const rawPx = baseSize * Math.pow(activeRatio.ratio, step.power);
          const px = Math.round(Math.min(rawPx, 58) * 10) / 10;
          const rem = (px / 16).toFixed(2);
          return (
            <div
              key={step.id}
              className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-baseline px-4 py-3.5 sm:px-5"
            >
              <div className="md:col-span-3 flex flex-wrap md:flex-col items-baseline gap-x-3 gap-y-0.5">
                <span className="text-xs font-semibold text-[var(--forma-fg)]">
                  {locale === "vi" ? step.roleVi : step.roleEn}
                </span>
                <span className="forma-mono forma-tabular text-xs text-[var(--forma-muted)]">
                  {px}px / {rem}rem · lh {step.lineHeight}
                </span>
              </div>
              <div className="md:col-span-9 min-w-0 overflow-hidden">
                <p
                  className={cn(
                    "m-0 text-[var(--forma-fg)] break-words",
                    step.font === "display" && "forma-display",
                    step.font === "mono" && "forma-mono",
                  )}
                  style={{
                    fontSize: `${px}px`,
                    lineHeight: step.lineHeight,
                  }}
                >
                  {sample || "Forma UI"}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
