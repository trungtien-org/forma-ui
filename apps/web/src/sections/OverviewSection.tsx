import * as React from "react";
import {
  Badge,
  BauhausBadgeMatrix,
  Button,
  DataTickerBar,
  FORMA_THEMES,
  FORMA_THEME_META,
  FormaProvider,
  KineticHeadline,
  SplitFlapBoard,
  SwissGridSystem,
  SwissRailwayClock,
  useForma,
  type FormaTheme,
} from "forma-ui";
import { COPY, type Locale, type NavSection } from "../i18n";

interface OverviewSectionProps {
  locale: Locale;
  onNavigate: (section: NavSection) => void;
  onOpenPalette: () => void;
}

const HERO_BOARDS: Record<Locale, string[][]> = {
  en: [
    [
      "■ FORMA UI  V2.0  ",
      "● SWISS · BAUHAUS ",
      "▲ BRUTAL · TUI    ",
      "◆ 104 LIVE · 48SVG",
    ],
    [
      "■ ZURICH HB 14:07 ",
      "● SAIGON SE1 19:30",
      "▲ 53 UI · 48 BLOCK",
      "◆ EN / VI  TYPE   ",
    ],
  ],
  vi: [
    [
      "■ FORMA UI  V2.0  ",
      "● LUOI THUY SI 12C",
      "▲ BAUHAUS · TUI   ",
      "◆ 104 MUC LIVE OK ",
    ],
    [
      "■ HA NOI SE1 19:30",
      "● ZURICH IC3 14:07",
      "▲ 53 UI · 48 BLOCK",
      "◆ SONG NGU EN/VI  ",
    ],
  ],
};

export function OverviewSection({
  locale,
  onNavigate,
  onOpenPalette,
}: OverviewSectionProps) {
  const t = COPY[locale];
  const { theme, setTheme, mode } = useForma();
  const [boardIdx, setBoardIdx] = React.useState(0);
  const [fastClock, setFastClock] = React.useState(false);

  const activeBoard = HERO_BOARDS[locale][boardIdx % 2];

  return (
    <div className="flex flex-col gap-12">
      {/* Hero Banner */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border-b border-[var(--forma-border)] pb-10">
        <div className="lg:col-span-7 flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="accent" dot>
              v2.0.0
            </Badge>
            <span className="forma-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--forma-muted)] leading-snug">
              {t.hero.eyebrow}
            </span>
          </div>

          <KineticHeadline
            as="h1"
            effect="shear"
            accentWordIndex={1}
            text={t.hero.title}
            className="text-4xl sm:text-5xl xl:text-6xl"
          />

          <p className="max-w-2xl text-base text-[var(--forma-muted)] leading-relaxed">
            {t.hero.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <Button
              variant="primary"
              size="md"
              onClick={() => onNavigate("components")}
            >
              {t.hero.ctaComponents}
            </Button>
            <Button
              variant="secondary"
              size="md"
              onClick={() => onNavigate("blocks")}
            >
              {t.hero.ctaBlocks}
            </Button>
            <Button
              variant="outline"
              size="md"
              onClick={() => onNavigate("studios")}
            >
              {t.hero.ctaStudios}
            </Button>
            <Button
              variant="outline"
              size="md"
              shortcut="⌘K"
              onClick={onOpenPalette}
            >
              {t.hero.ctaPalette}
            </Button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-[var(--forma-border-subtle)] forma-mono">
            {[
              { k: "MOVEMENTS", v: "05 × 2" },
              { k: "LIVE REGISTRY", v: "104/104" },
              { k: "UI + BLOCKS", v: "53 + 48" },
              { k: "SVG + MCP", v: "48 + 08" },
            ].map((stat) => (
              <div key={stat.k} className="forma-panel px-3 py-2.5">
                <div className="text-[10px] text-[var(--forma-muted)]">
                  {stat.k}
                </div>
                <div className="text-xl font-bold text-[var(--forma-fg)]">
                  {stat.v}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-4">
          <SplitFlapBoard
            lines={activeBoard}
            columns={18}
            rows={4}
            size="sm"
            transition="wave"
            header={
              locale === "vi"
                ? "BẢNG LẬT CƠ KHÍ · TRỰC TIẾP"
                : "MECHANICAL SPLIT-FLAP · LIVE"
            }
            footer="SOLARI DI UDINE / VESTABOARD SPEC"
          />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => setBoardIdx((n) => n + 1)}
            >
              {locale === "vi" ? "↻ LẬT THÔNG ĐIỆP KHÁC" : "↻ CYCLE FLAP BOARD"}
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => onNavigate("studios")}
            >
              {locale === "vi" ? "Mở Studio đầy đủ →" : "Open Full Studio →"}
            </Button>
          </div>
        </div>
      </section>

      <DataTickerBar
        inverted
        items={[
          { label: "01 SWISS", value: "12-COL HAIRLINE", delta: "0PX", tone: "neutral" },
          { label: "02 BAUHAUS", value: "KANDINSKY TRIAD", delta: "1925", tone: "up" },
          { label: "03 BRUTAL", value: "3PX + 5PX HARD", delta: "RAW", tone: "neutral" },
          { label: "04 TUI", value: "BLOOMBERG / CLI", delta: "[⌘K]", tone: "up" },
          { label: "05 POSTER", value: "KINETIC DIN √2", delta: "TYPE", tone: "neutral" },
          { label: "VIETNAMESE", value: "BE VIETNAM PRO", delta: "DIACRITIC OK", tone: "up" },
        ]}
      />

      {/* Section 01: 5 Movements side-by-side live scoped comparison */}
      <section className="flex flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <h2 className="forma-display text-2xl sm:text-3xl font-bold text-[var(--forma-fg)]">
            {t.fiveMovementsTitle}
          </h2>
          <p className="max-w-3xl text-sm text-[var(--forma-muted)]">
            {t.fiveMovementsDesc}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4">
          {FORMA_THEMES.map((id: FormaTheme, idx: number) => {
            const meta = FORMA_THEME_META[id];
            const isSelected = theme === id;
            return (
              <FormaProvider
                key={id}
                target="self"
                theme={id}
                mode={mode}
                className="h-full"
              >
                <div
                  className="forma-frame flex h-full flex-col justify-between gap-4 p-4"
                  style={
                    isSelected
                      ? { outline: "2px solid var(--forma-accent)", outlineOffset: "2px" }
                      : undefined
                  }
                >
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <span className="forma-mono text-[10px] font-bold uppercase text-[var(--forma-accent)]">
                        0{idx + 1} · {meta.era}
                      </span>
                      <span className="flex gap-1">
                        {meta.swatches.map((hex) => (
                          <span
                            key={hex}
                            className="h-2.5 w-2.5 border border-black/30"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </span>
                    </div>
                    <h3 className="forma-display text-lg font-bold text-[var(--forma-fg)]">
                      {locale === "vi" ? meta.nameVi : meta.name}
                    </h3>
                    <p className="text-xs text-[var(--forma-muted)] leading-relaxed">
                      {locale === "vi" ? meta.taglineVi : meta.tagline}
                    </p>
                  </div>

                  <div className="flex flex-col gap-2 border-t border-[var(--forma-border-subtle)] pt-3">
                    <div className="flex items-center gap-1.5">
                      <Badge variant="accent">LIVE</Badge>
                      <Badge variant="outline">A1</Badge>
                    </div>
                    <Button
                      size="sm"
                      variant={isSelected ? "secondary" : "primary"}
                      onClick={() => setTheme(id)}
                      className="w-full"
                    >
                      {isSelected
                        ? locale === "vi"
                          ? "ĐANG KÍCH HOẠT ✓"
                          : "ACTIVE THEME ✓"
                        : locale === "vi"
                          ? "ÁP DỤNG"
                          : "ACTIVATE"}
                    </Button>
                  </div>
                </div>
              </FormaProvider>
            );
          })}
        </div>
      </section>

      {/* Section 02: SBB Clock + Bauhaus Triad */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-4 flex flex-col gap-4">
          <SwissRailwayClock
            size={210}
            station={locale === "vi" ? "GA ZÜRICH HB" : "ZÜRICH HB · SBB"}
            speed={fastClock ? 6 : 1}
            className="w-full"
          />
          <Button
            size="sm"
            variant="outline"
            onClick={() => setFastClock((v) => !v)}
          >
            {fastClock
              ? locale === "vi"
                ? "TỐC ĐỘ 6× (XEM NHỊP DỪNG 1.5s)"
                : "6× SPEED (DEMO 1.5s PAUSE)"
              : locale === "vi"
                ? "THỜI GIAN THỰC 1× · BẬT 6× ĐỂ XEM DỪNG 1.5s"
                : "REAL-TIME 1× · CLICK FOR 6× DEMO"}
          </Button>
        </div>

        <div className="lg:col-span-8 flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <h2 className="forma-display text-2xl sm:text-3xl font-bold text-[var(--forma-fg)]">
              {t.liveMechanicsTitle}
            </h2>
            <p className="text-sm text-[var(--forma-muted)] leading-relaxed">
              {t.liveMechanicsDesc}
            </p>
          </div>
          <BauhausBadgeMatrix
            cells={[
              {
                id: "sbb",
                shape: "triangle",
                label: locale === "vi" ? "CHU KỲ SBB" : "SBB MECHANICS",
                value: "58.5s+1.5s",
                caption: locale === "vi" ? "Quét + Dừng đỉnh 12h" : "Sweep + Top Hold",
              },
              {
                id: "flap",
                shape: "square",
                label: locale === "vi" ? "BẢNG LẬT CƠ KHÍ" : "SPLIT-FLAP",
                value: "3D HINGE",
                caption: "Web Audio Clack SFX",
              },
              {
                id: "vi",
                shape: "circle",
                label: locale === "vi" ? "CHỮ VIỆT CHUẨN" : "VIETNAMESE TYPE",
                value: "Ế Ộ Ữ Ẫ",
                caption: "Be Vietnam Pro + Plex",
              },
            ]}
          />
        </div>
      </section>

      {/* Section 03: Swiss Grid System & Bilingual Vietnamese Specimen */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <h2 className="forma-display text-2xl sm:text-3xl font-bold text-[var(--forma-fg)]">
            {t.gridManifestoTitle}
          </h2>
          <p className="max-w-3xl text-sm text-[var(--forma-muted)]">
            {t.gridManifestoDesc}
          </p>
        </div>

        <SwissGridSystem
          columns={12}
          code={
            locale === "vi"
              ? "MẪU CHỮ SONG NGỮ · LƯỚI 12 CỘT · DIN √2"
              : "BILINGUAL SPECIMEN · 12-COL SWISS RASTER · DIN √2"
          }
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-7 flex flex-col gap-3">
              <span className="forma-mono text-xs font-bold uppercase text-[var(--forma-accent)]">
                DISPLAY · SPACE GROTESK + BE VIETNAM PRO
              </span>
              <p className="forma-display text-3xl sm:text-4xl font-bold leading-[1.12] text-[var(--forma-fg)]">
                Kiến trúc chữ Việt rõ dấu, sắc nét trên lưới Thụy Sĩ.
              </p>
              <p className="text-sm text-[var(--forma-muted)] leading-relaxed">
                Thử nghiệm dấu chồng phức tạp ở cỡ chữ nhỏ: <em>điều phối hệ thống dữ liệu mật độ cao, chuẩn mực thiết kế triển lãm &amp; đồng bộ thời gian thực</em> — <strong>Ế, Ệ, Ổ, Ộ, Ữ, Ẫ, Ỷ, Đ</strong>.
              </p>
            </div>
            <div className="md:col-span-5 forma-panel p-4 flex flex-col justify-between gap-3 forma-mono text-xs">
              <div className="text-[10px] font-bold uppercase text-[var(--forma-accent)]">
                MONO · IBM PLEX MONO · TABULAR
              </div>
              <div className="flex flex-col gap-1 text-[var(--forma-fg)]">
                <div>01 | ZÜRICH HB   | 14:07:58.5 | OK</div>
                <div>02 | HÀ NỘI SE1  | 19:30:00.0 | LIVE</div>
                <div>03 | TP.HCM SGN  | 09:12:44.2 | SYNC</div>
                <div>04 | ĐÀ NẴNG DAD | 20:15:11.8 | HOLD</div>
              </div>
              <div className="border-t border-[var(--forma-border-subtle)] pt-2 text-[10px] text-[var(--forma-muted)]">
                --forma-unit: 4px · line-height: 1.55 · zero clipping
              </div>
            </div>
          </div>
        </SwissGridSystem>
      </section>
    </div>
  );
}
