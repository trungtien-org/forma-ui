import * as React from "react";
import {
  Badge,
  KineticHeadline,
  SegmentedControl,
  SplitFlapStudio,
  SwissPosterComposer,
  SwissRailwayClock,
  TuiPane,
  TuiStatusBar,
  type KineticEffect,
} from "@trungtien-org/forma-ui";
import { COPY, type Locale } from "../i18n";

export function StudiosSection({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  const [effect, setEffect] = React.useState<KineticEffect>("shear");
  const [clockSpeed, setClockSpeed] = React.useState(1);

  return (
    <div className="flex flex-col gap-10">
      <div className="forma-section-head border-b border-[var(--forma-border)] pb-5">
        <Badge variant="accent">LIVE INTERACTIVE STUDIOS</Badge>
        <h1 className="forma-display text-3xl sm:text-4xl font-bold text-[var(--forma-fg)]">
          {t.studiosTitle}
        </h1>
        <p className="max-w-3xl text-sm text-[var(--forma-muted)]">
          {t.studiosSubtitle}
        </p>
      </div>

      {/* Studio 01: Split-Flap Studio */}
      <section className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <Badge variant="secondary">STUDIO 01</Badge>
          <h2 className="forma-display text-2xl font-bold text-[var(--forma-fg)]">
            {locale === "vi"
              ? "Studio Bảng Lật Khởi Hành & Trạng Thái Trực Tiếp"
              : "Live Split-Flap Departure & Status Studio"}
          </h2>
        </div>
        <SplitFlapStudio locale={locale} />
      </section>

      {/* Studio 02: Swiss Poster & Grid Composer */}
      <section className="flex flex-col gap-4 border-t border-[var(--forma-border)] pt-8">
        <div className="flex items-center gap-2">
          <Badge variant="secondary">STUDIO 02</Badge>
          <h2 className="forma-display text-2xl font-bold text-[var(--forma-fg)]">
            {locale === "vi"
              ? "Trình Sáng Tác Áp-Phích Thụy Sĩ & Hệ Lưới DIN"
              : "Swiss Poster & Grid Composer"}
          </h2>
        </div>
        <SwissPosterComposer locale={locale} />
      </section>

      {/* Studio 03: Kinetic Typography + SBB Clock Physics Lab */}
      <section className="flex flex-col gap-4 border-t border-[var(--forma-border)] pt-8">
        <div className="flex items-center gap-2">
          <Badge variant="secondary">STUDIO 03</Badge>
          <h2 className="forma-display text-2xl font-bold text-[var(--forma-fg)]">
            {locale === "vi"
              ? "Phòng Thí Nghiệm Chữ Động & Đồng Hồ SBB 58.5s"
              : "Kinetic Typography & SBB Clock Physics Lab"}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <TuiPane
            className="lg:col-span-8"
            title={locale === "vi" ? "CHỮ ĐỘNG TƯƠNG TÁC" : "KINETIC TYPE STAGE"}
            index="LAB-A"
            shortcut="[HOVER]"
            active
          >
            <div className="mb-5">
              <SegmentedControl
                size="sm"
                ariaLabel={locale === "vi" ? "Hiệu ứng chữ động" : "Kinetic typography effect"}
                value={effect}
                onValueChange={setEffect}
                options={[
                  { value: "shear", label: "shear" },
                  { value: "wave", label: "wave" },
                  { value: "track-expand", label: "track-expand" },
                  { value: "split-invert", label: "split-invert" },
                  { value: "mechanical", label: "mechanical" },
                ]}
              />
            </div>
            <div className="forma-panel p-6">
              <KineticHeadline
                as="h3"
                effect={effect}
                accentWordIndex={2}
                eyebrow={
                  locale === "vi"
                    ? "DI CHUỘT LÊN TỪNG TỪ ĐỂ XEM CHUYỂN ĐỘNG"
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
          </TuiPane>

          <TuiPane
            className="lg:col-span-4"
            title="SBB 58.5s + 1.5s"
            index="LAB-B"
            meta={`${clockSpeed}×`}
          >
            <div className="flex flex-col items-center gap-3">
              <SwissRailwayClock
                size={168}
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
          </TuiPane>
        </div>

        <TuiStatusBar
          modeLabel="STUDIO-LAB"
          context={`effect=${effect} · clock=${clockSpeed}x`}
          rightTelemetry="ZERO CANVAS BLOAT"
        />
      </section>
    </div>
  );
}
