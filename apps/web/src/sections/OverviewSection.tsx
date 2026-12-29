import * as React from "react";
import {
  Badge,
  BauhausBadgeMatrix,
  Button,
  DataTickerBar,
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
      "■ FORMA UI  V2.1  ",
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
      "■ FORMA UI  V2.1  ",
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

function FiveMovementPosters({
  locale,
  activeTheme,
  onSelectTheme,
}: {
  locale: Locale;
  activeTheme: FormaTheme;
  onSelectTheme: (id: FormaTheme) => void;
}) {
  const activateLabel = (id: FormaTheme) =>
    activeTheme === id
      ? locale === "vi"
        ? "ĐANG KÍCH HOẠT ✓"
        : "ACTIVE THEME ✓"
      : locale === "vi"
        ? "ÁP DỤNG NGAY"
        : "ACTIVATE";

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-5 p-1.5 pb-3 pr-2 items-stretch">
      {/* 01 · SWISS INTERNATIONAL STYLE — Zürich 1957 archival paper + 12-col red hairlines + giant 01 + ZERO shadow */}
      <FormaProvider target="self" theme="swiss" mode="light" className="h-full">
        <div
          role="region"
          aria-label="01 Swiss Grid"
          className="relative flex h-full flex-col justify-between border border-[#111111] bg-[#f6f5f2] text-[#0e0e0e] transition-colors"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(225,37,27,0.14) 1px, transparent 1px)",
            backgroundSize: "25% 100%",
            outline:
              activeTheme === "swiss" ? "2px solid #e1251b" : undefined,
            outlineOffset: activeTheme === "swiss" ? "3px" : undefined,
          }}
        >
          {/* Signal Red architectural masthead */}
          <div className="flex items-stretch border-b border-[#111111]">
            <div className="flex-1 px-4 py-3 flex flex-col justify-between bg-[#ffffff]/80">
              <span className="forma-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#e1251b]">
                ZÜRICH · 1957
              </span>
              <span className="forma-display text-5xl font-bold leading-none tracking-[-0.05em] text-[#0e0e0e] mt-1">
                01
              </span>
            </div>
            <div className="w-12 bg-[#e1251b] flex flex-col items-center justify-between py-2.5 text-white border-l border-[#111111]">
              <span className="forma-mono text-[9px] font-bold">CH</span>
              <span className="block h-3.5 w-3.5 bg-white" />
            </div>
          </div>

          <div className="flex flex-1 flex-col justify-between gap-4 p-4">
            <div className="flex flex-col gap-1.5">
              <h3 className="forma-display text-xl font-bold tracking-[-0.03em] text-[#0e0e0e]">
                {locale === "vi" ? FORMA_THEME_META.swiss.nameVi : FORMA_THEME_META.swiss.name}
              </h3>
              <p className="text-xs leading-relaxed text-[#474744]">
                {locale === "vi"
                  ? "Giấy lưu trữ lạnh, 0px bóng đổ, lưới 12 cột sắc mảnh 1px & Đỏ Tín hiệu."
                  : "Cold archival paper, 0px shadow, 1px hairline 12-col raster & Signal Red."}
              </p>
            </div>

            <div className="flex flex-col gap-2.5 border-t border-[#111111]/25 pt-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <Badge variant="accent">0PX SHADOW</Badge>
                <Badge variant="outline">1PX GRID</Badge>
              </div>
              <Button
                size="sm"
                variant={activeTheme === "swiss" ? "secondary" : "primary"}
                onClick={() => onSelectTheme("swiss")}
                className="w-full"
              >
                {activateLabel("swiss")}
              </Button>
            </div>
          </div>
        </div>
      </FormaProvider>

      {/* 02 · BAUHAUS DESSAU 1925 — Warm Dessau paper + 2.5px Mondrian grid + LARGE Kandinsky Circle/Square/Triangle */}
      <FormaProvider target="self" theme="bauhaus" mode="light" className="h-full">
        <div
          role="region"
          aria-label="02 Bauhaus Dessau"
          className="relative flex h-full flex-col justify-between border-[2.5px] border-[#141210] bg-[#f3e9d2] text-[#141210]"
          style={{
            outline:
              activeTheme === "bauhaus" ? "2.5px solid #1d4ed8" : undefined,
            outlineOffset: activeTheme === "bauhaus" ? "3px" : undefined,
          }}
        >
          {/* Large iconic Kandinsky geometric composition partitioned by 2.5px ink rules */}
          <div className="grid grid-cols-3 border-b-[2.5px] border-[#141210] h-[92px] bg-[#fbf5e6]">
            {/* Red Square */}
            <div className="flex items-center justify-center border-r-[2.5px] border-[#141210] bg-[#f3e9d2] p-2">
              <div className="h-12 w-12 bg-[#d62828] border-[2.5px] border-[#141210]" />
            </div>
            {/* Yellow Triangle */}
            <div className="flex items-center justify-center border-r-[2.5px] border-[#141210] bg-[#fbf5e6] p-2">
              <svg
                width="54"
                height="48"
                viewBox="0 0 54 48"
                aria-hidden="true"
                className="overflow-visible"
              >
                <polygon
                  points="27,3 51,45 3,45"
                  fill="#f2c200"
                  stroke="#141210"
                  strokeWidth="2.8"
                  strokeLinejoin="miter"
                />
              </svg>
            </div>
            {/* Blue Circle */}
            <div className="flex items-center justify-center bg-[#f3e9d2] p-2">
              <div className="h-12 w-12 rounded-full bg-[#1d4ed8] border-[2.5px] border-[#141210]" />
            </div>
          </div>

          {/* Primary tri-bar index strip */}
          <div className="flex items-center justify-between border-b-[2.5px] border-[#141210] bg-[#e8dab8] px-3.5 py-1.5 forma-mono text-[10px] font-bold uppercase">
            <span>02 · DESSAU · 1925</span>
            <span className="text-[#1d4ed8]">■ ▲ ●</span>
          </div>

          <div className="flex flex-1 flex-col justify-between gap-4 p-4">
            <div className="flex flex-col gap-1.5">
              <h3 className="forma-display text-xl font-extrabold text-[#141210]">
                {locale === "vi" ? FORMA_THEME_META.bauhaus.nameVi : FORMA_THEME_META.bauhaus.name}
              </h3>
              <p className="text-xs leading-relaxed text-[#4a4336]">
                {locale === "vi"
                  ? "Giấy Dessau vàng kem, viền mực 2.5px & khối màu nguyên sơ Kandinsky."
                  : "Warm Dessau paper, 2.5px structural ink & Kandinsky primary triad geometry."}
              </p>
            </div>

            <div className="flex flex-col gap-2.5 border-t-[2px] border-[#141210] pt-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <Badge variant="secondary">TRIAD</Badge>
                <Badge variant="tertiary">2.5PX INK</Badge>
              </div>
              <Button
                size="sm"
                variant={activeTheme === "bauhaus" ? "secondary" : "primary"}
                onClick={() => onSelectTheme("bauhaus")}
                className="w-full"
              >
                {activateLabel("bauhaus")}
              </Button>
            </div>
          </div>
        </div>
      </FormaProvider>

      {/* 03 · NEO-BRUTALISM — Full-bleed Acid Yellow #FFE500 + heavy 3px black border + MASSIVE 6px 6px 0 hard black shadow */}
      <FormaProvider target="self" theme="brutal" mode="light" className="h-full">
        <div
          role="region"
          aria-label="03 Neo-Brutalism"
          className="relative flex h-full flex-col justify-between border-[3px] border-[#000000] bg-[#ffe500] text-[#000000]"
          style={{
            boxShadow: "6px 6px 0px #000000",
            outline:
              activeTheme === "brutal" ? "3px solid #ff5a36" : undefined,
            outlineOffset: activeTheme === "brutal" ? "5px" : undefined,
          }}
        >
          {/* Raw brutalist top strip */}
          <div className="flex items-center justify-between border-b-[3px] border-[#000000] bg-[#000000] px-3.5 py-2 text-[#ffe500] forma-mono text-[10px] font-extrabold uppercase tracking-[0.1em]">
            <span>03 · BRUTAL // RAW</span>
            <span className="bg-[#ff5a36] text-[#000000] px-1.5 py-0.5 font-black">
              6PX HARD
            </span>
          </div>

          <div className="flex flex-1 flex-col justify-between gap-4 p-4">
            <div className="flex flex-col gap-2">
              <h3 className="forma-display text-2xl font-black uppercase leading-none tracking-[-0.04em] text-[#000000]">
                {locale === "vi" ? FORMA_THEME_META.brutal.nameVi : FORMA_THEME_META.brutal.name}
              </h3>
              <div className="border-[3px] border-[#000000] bg-[#ffffff] p-2.5 text-xs font-semibold leading-snug text-[#000000] shadow-[4px_4px_0px_#000000]">
                {locale === "vi"
                  ? "Nền vàng neon gắt, viền đen dày 3px, bóng cứng 6px & nhấn lún vật lý."
                  : "Acid yellow voltage, 3px ink border, 6px solid hard shadow & physical slam."}
              </div>
            </div>

            <div className="flex flex-col gap-2.5 pt-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="forma-mono border-[2.5px] border-[#000000] bg-[#ff5a36] px-2 py-0.5 text-[10px] font-black uppercase text-[#000000] shadow-[3px_3px_0px_#000000]">
                  3PX INK
                </span>
                <span className="forma-mono border-[2.5px] border-[#000000] bg-[#3b82f6] px-2 py-0.5 text-[10px] font-black uppercase text-[#ffffff] shadow-[3px_3px_0px_#000000]">
                  RAW UX
                </span>
              </div>
              <Button
                size="sm"
                variant="outline"
                onClick={() => onSelectTheme("brutal")}
                className="w-full !bg-[#ffffff] !text-[#000000] hover:!bg-[#ff5a36]"
              >
                {activateLabel("brutal")}
              </Button>
            </div>
          </div>
        </div>
      </FormaProvider>

      {/* 04 · TERMINAL TUI — ALWAYS dark obsidian #0A0E14 console + box-drawing ┌─[ 04 TUI ]─┐ + phosphor green/amber + [J/K] [↵] */}
      <FormaProvider target="self" theme="tui" mode="dark" className="h-full">
        <div
          role="region"
          aria-label="04 Terminal TUI"
          className="relative flex h-full flex-col justify-between border border-[#22e584] bg-[#0a0e14] text-[#d7f5e5] forma-mono"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(34,229,132,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,229,132,0.06) 1px, transparent 1px)",
            backgroundSize: "12px 16px",
            outline:
              activeTheme === "tui" ? "2px solid #ffb000" : undefined,
            outlineOffset: activeTheme === "tui" ? "3px" : undefined,
          }}
        >
          {/* Authentic Box-Drawing Title Chrome */}
          <div className="border-b border-dashed border-[#2a4354] bg-[#0e141c] px-2.5 py-1.5 text-[10px] font-bold tracking-[0.04em] text-[#22e584] whitespace-nowrap overflow-hidden">
            ┌─[ 04 TUI ]──────────────[TTY0]─┐
          </div>

          <div className="flex flex-1 flex-col justify-between gap-3 p-3.5">
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between text-[10px]">
                <span className="bg-[#22e584] text-[#060a0e] px-1.5 py-0.5 font-bold">
                  INVERTED
                </span>
                <span className="text-[#ffb000] font-bold">PID:4096</span>
              </div>

              <h3 className="text-base font-bold uppercase tracking-[0.04em] text-[#22e584]">
                &gt; {locale === "vi" ? "TUI MẬT ĐỘ CAO" : "TERMINAL TUI"}
              </h3>

              {/* Mini terminal telemetry output */}
              <div className="border border-[#2a4354] bg-[#070a0f] p-2 text-[10px] leading-[1.45] text-[#9ec7b3]">
                <div><span className="text-[#22e584]">$</span> font: ibm-plex-mono</div>
                <div><span className="text-[#ffb000]">!</span> pane: ┌─[BOX-DRAW]─┐</div>
                <div><span className="text-[#38bdf8]">●</span> mode: cli // ratatui</div>
              </div>
            </div>

            <div className="flex flex-col gap-2 border-t border-dashed border-[#2a4354] pt-2.5">
              <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] text-[#ffb000]">
                <span>[F1] HELP</span>
                <span>[J/K] NAV</span>
                <span>[↵] RUN</span>
              </div>
              <Button
                size="sm"
                variant={activeTheme === "tui" ? "secondary" : "primary"}
                onClick={() => onSelectTheme("tui")}
                className="w-full"
              >
                {activeTheme === "tui"
                  ? locale === "vi"
                    ? "ACTIVE ✓"
                    : "ACTIVE ✓"
                  : locale === "vi"
                    ? "MỞ TUI ↵"
                    : "ATTACH ↵"}
              </Button>
            </div>
          </div>

          <div className="flex items-center justify-between px-2.5 pb-1.5 text-[10px] text-[#2a4354] select-none">
            <span>└─</span>
            <span className="flex-1 overflow-hidden whitespace-nowrap px-1">
              ────────────────────────────────────
            </span>
            <span>─┘</span>
          </div>
        </div>
      </FormaProvider>

      {/* 05 · KINETIC EXHIBITION POSTER — Full-bleed Kunsthalle Cobalt #0038FF + giant bleeding white display + circular Vermilion #FF4D00 seal */}
      <FormaProvider target="self" theme="poster" mode="light" className="h-full">
        <div
          role="region"
          aria-label="05 Kinetic Poster"
          className="relative flex h-full flex-col justify-between overflow-hidden border-2 border-[#07070b] bg-[#0038ff] text-[#ffffff]"
          style={{
            outline:
              activeTheme === "poster" ? "2px solid #ff4d00" : undefined,
            outlineOffset: activeTheme === "poster" ? "3px" : undefined,
          }}
        >
          {/* Vermilion top exhibition ribbon */}
          <div className="flex items-center justify-between bg-[#ff4d00] px-3.5 py-1.5 border-b-2 border-[#07070b] forma-mono text-[10px] font-extrabold uppercase tracking-[0.12em] text-white">
            <span>05 · KUNSTHALLE</span>
            <span>DIN √2</span>
          </div>

          {/* Tilted circular exhibition museum seal */}
          <div
            aria-hidden="true"
            className="absolute right-3 top-11 flex h-14 w-14 -rotate-12 flex-col items-center justify-center rounded-full border-2 border-[#07070b] bg-[#ff4d00] text-center text-[9px] font-black uppercase leading-tight text-white shadow-none"
          >
            <span>BASEL</span>
            <span>2026</span>
          </div>

          <div className="flex flex-1 flex-col justify-between gap-4 p-4">
            <div className="flex flex-col gap-2 pr-12 pt-1">
              <span className="forma-mono text-[10px] font-bold uppercase tracking-[0.16em] text-white/80">
                EXHIBITION NO. 05
              </span>
              <h3 className="forma-display text-3xl font-extrabold uppercase leading-[0.94] tracking-[-0.05em] text-white">
                {locale === "vi" ? "ÁP-PHÍCH ĐỘNG" : "KINETIC POSTER"}
              </h3>
            </div>

            <p className="text-xs leading-relaxed text-white/90 border-t border-white/35 pt-2.5">
              {locale === "vi"
                ? "Tương phản Kunsthalle Xanh Cobalt + Chu Sa, chữ ngoại cỡ & tem tròn triển lãm."
                : "Full-bleed Cobalt & Vermilion contrast, giant display type & exhibition seal."}
            </p>

            <div className="flex flex-col gap-2">
              <Button
                size="sm"
                variant="primary"
                onClick={() => onSelectTheme("poster")}
                className="w-full !bg-[#ff4d00] !text-white !border-[#07070b] hover:!bg-[#07070b]"
              >
                {activateLabel("poster")}
              </Button>
            </div>
          </div>
        </div>
      </FormaProvider>
    </div>
  );
}

export function OverviewSection({
  locale,
  onNavigate,
  onOpenPalette,
}: OverviewSectionProps) {
  const t = COPY[locale];
  const { theme, setTheme, setMode } = useForma();
  const [boardIdx, setBoardIdx] = React.useState(0);
  const [fastClock, setFastClock] = React.useState(false);

  const activeBoard = HERO_BOARDS[locale][boardIdx % 2];

  const handleSelectMovement = (id: FormaTheme) => {
    setTheme(id);
    if (id === "tui") {
      setMode("dark");
    }
  };

  return (
    <div className="flex flex-col gap-12">
      {/* Hero Banner */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border-b-[var(--forma-border-width)] border-[var(--forma-border)] pb-10">
        <div className="lg:col-span-7 flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="accent" dot>
              v2.1.0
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

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <Button
              variant="primary"
              size="md"
              className="px-3.5"
              onClick={() => onNavigate("components")}
            >
              {t.hero.ctaComponents}
            </Button>
            <Button
              variant="secondary"
              size="md"
              className="px-3.5"
              onClick={() => onNavigate("blocks")}
            >
              {t.hero.ctaBlocks}
            </Button>
            <Button
              variant="outline"
              size="md"
              className="px-3.5"
              onClick={() => onNavigate("studios")}
            >
              {t.hero.ctaStudios}
            </Button>
            <Button
              variant="outline"
              size="md"
              className="px-3.5"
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
          { label: "03 BRUTAL", value: "3PX + 6PX HARD", delta: "RAW", tone: "neutral" },
          { label: "04 TUI", value: "┌─[TERMINAL]─┐", delta: "[⌘K]", tone: "up" },
          { label: "05 POSTER", value: "COBALT × VERMILION", delta: "DIN √2", tone: "neutral" },
          { label: "VIETNAMESE", value: "BE VIETNAM PRO", delta: "DIACRITIC OK", tone: "up" },
        ]}
      />

      {/* Section 01: 5 Movements side-by-side museum poster comparison */}
      <section id="five-movements" className="flex flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <h2 className="forma-display text-2xl sm:text-3xl font-bold text-[var(--forma-fg)]">
            {t.fiveMovementsTitle}
          </h2>
          <p className="max-w-3xl text-sm text-[var(--forma-muted)]">
            {t.fiveMovementsDesc}
          </p>
        </div>

        <FiveMovementPosters
          locale={locale}
          activeTheme={theme}
          onSelectTheme={handleSelectMovement}
        />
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
