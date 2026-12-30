import * as React from "react";
import {
  KineticHeadline,
  LayoutRuler,
  SegmentedControl,
  SplitFlapStudio,
  SwissPosterComposer,
  SwissRailwayClock,
  TypeScale,
  type KineticEffect,
} from "@trungtien-org/forma-ui";
import { COPY, type Locale } from "../i18n";

export function StudiosSection({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  const [effect, setEffect] = React.useState<KineticEffect>("mechanical");
  const [clockSpeed, setClockSpeed] = React.useState(1);

  return (
    <div className="flex flex-col gap-14">
      <header className="forma-section-head border-b border-[var(--forma-border-subtle)] pb-6">
        <span className="forma-mono text-xs font-semibold text-[var(--forma-accent)]">
          {locale === "vi" ? "XƯỞNG TƯƠNG TÁC TRỰC TIẾP" : "INTERACTIVE WORKSHOPS"}
        </span>
        <h1 className="forma-display text-3xl sm:text-4xl font-bold text-[var(--forma-fg)] m-0">
          {t.studiosTitle}
        </h1>
        <p className="forma-docs-prose max-w-3xl text-sm sm:text-base text-[var(--forma-muted)] m-0">
          {t.studiosSubtitle}
        </p>
      </header>

      {/* Studio 01: Swiss Poster & Grid Composer */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <span className="forma-mono text-xs font-semibold text-[var(--forma-accent)]">
            01 · DIN ISO 216
          </span>
          <h2 className="forma-display text-2xl font-bold text-[var(--forma-fg)] m-0">
            {locale === "vi"
              ? "Trình Sáng Tác Áp Phích Thụy Sĩ & Xuất SVG"
              : "Swiss Poster & DIN √2 Composer"}
          </h2>
        </div>
        <SwissPosterComposer locale={locale} />
      </section>

      {/* Studio 02: TypeScale & LayoutRuler */}
      <section className="flex flex-col gap-6 border-t border-[var(--forma-border-subtle)] pt-10">
        <div className="flex flex-col gap-1">
          <span className="forma-mono text-xs font-semibold text-[var(--forma-accent)]">
            02 · TYPOGRAPHY &amp; GRID
          </span>
          <h2 className="forma-display text-2xl font-bold text-[var(--forma-fg)] m-0">
            {locale === "vi"
              ? "Thang Cỡ Chữ Hài Hòa & Thước Đo Lưới Bất Đối Xứng"
              : "Harmonic Type Scale & Asymmetric Grid Caliper"}
          </h2>
        </div>
        <TypeScale locale={locale} />
        <LayoutRuler locale={locale} />
      </section>

      {/* Studio 03: Split-Flap Studio */}
      <section className="flex flex-col gap-4 border-t border-[var(--forma-border-subtle)] pt-10">
        <div className="flex flex-col gap-1">
          <span className="forma-mono text-xs font-semibold text-[var(--forma-accent)]">
            03 · SOLARI MECHANICS
          </span>
          <h2 className="forma-display text-2xl font-bold text-[var(--forma-fg)] m-0">
            {locale === "vi"
              ? "Xưởng Bảng Lật Cơ Khí & Trạng Thái Khởi Hành"
              : "Split-Flap Departure & Status Studio"}
          </h2>
        </div>
        <SplitFlapStudio locale={locale} />
      </section>

      {/* Studio 04: Kinetic Typography + SBB Clock Physics Lab */}
      <section className="flex flex-col gap-4 border-t border-[var(--forma-border-subtle)] pt-10">
        <div className="flex flex-col gap-1">
          <span className="forma-mono text-xs font-semibold text-[var(--forma-accent)]">
            04 · KINETIC &amp; HOROLOGY
          </span>
          <h2 className="forma-display text-2xl font-bold text-[var(--forma-fg)] m-0">
            {locale === "vi"
              ? "Chuyển Động Chữ Việt & Đồng Hồ SBB 58.5s"
              : "Kinetic Typography & SBB 58.5s Clock"}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 forma-surface bg-[var(--forma-surface)] p-5 sm:p-6 flex flex-col gap-5">
            <SegmentedControl
              size="sm"
              ariaLabel={locale === "vi" ? "Hiệu ứng chữ động" : "Kinetic typography effect"}
              value={effect}
              onValueChange={setEffect}
              options={[
                { value: "mechanical", label: "Mechanical" },
                { value: "shear", label: "Shear" },
                { value: "wave", label: "Wave" },
                { value: "track-expand", label: "Track" },
                { value: "split-invert", label: "Invert" },
              ]}
            />
            <div className="border-t border-[var(--forma-border-subtle)] pt-6 pb-2">
              <KineticHeadline
                as="h3"
                effect={effect}
                accentWordIndex={2}
                eyebrow={
                  locale === "vi"
                    ? "DI CHUỘT LÊN TỪNG TỪ ĐỂ THỬ HIỆU ỨNG"
                    : "HOVER EACH WORD TO TRIGGER MOTION"
                }
                text={
                  locale === "vi"
                    ? "Chuyển động Cơ khí & Sắc nét Tiếng Việt"
                    : "Mechanical Motion & Razor-Sharp Typography"
                }
                className="text-3xl sm:text-4xl"
              />
            </div>
          </div>

          <div className="lg:col-span-4 forma-surface bg-[var(--forma-surface)] p-5 flex flex-col items-center gap-4">
            <SwissRailwayClock
              size={172}
              station="BASEL SBB"
              speed={clockSpeed}
            />
            <SegmentedControl
              size="sm"
              ariaLabel={locale === "vi" ? "Tốc độ đồng hồ" : "Clock speed"}
              value={String(clockSpeed)}
              onValueChange={(v) => setClockSpeed(Number(v))}
              options={[
                { value: "1", label: "1×" },
                { value: "6", label: "6×" },
                { value: "15", label: "15×" },
              ]}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
