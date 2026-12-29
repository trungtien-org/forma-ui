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
} from "@trungtien-org/forma-ui";
import { APP_VERSION, COPY, type Locale, type NavSection } from "../i18n";

interface OverviewSectionProps {
  locale: Locale;
  onNavigate: (section: NavSection) => void;
  onOpenPalette: () => void;
}

const SHADCN_QUICK_ADD =
  "npx shadcn@latest add https://trungtien-org.github.io/forma-ui/r/forma-provider.json";

const HERO_BOARDS: Record<Locale, string[][]> = {
  en: [
    [
      "■ FORMA UI  V2.3  ",
      "● SWISS · BAUHAUS ",
      "▲ BRUTAL · TUI    ",
      "◆ 105 LIVE · 48SVG",
    ],
    [
      "■ ZURICH HB 14:07 ",
      "● SAIGON SE1 19:30",
      "▲ 1 API · 5 STYLES",
      "◆ ZERO BLOAT · MIT",
    ],
  ],
  vi: [
    [
      "■ FORMA UI  V2.3  ",
      "● LUOI THUY SI 12C",
      "▲ BAUHAUS · TUI   ",
      "◆ 105 MUC LIVE OK ",
    ],
    [
      "■ HA NOI SE1 19:30",
      "● ZURICH IC3 14:07",
      "▲ 1 API · 5 PHONG ",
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
      {/* 01 · SWISS INTERNATIONAL STYLE */}
      <FormaProvider target="self" theme="swiss" mode="light" className="h-full">
        <div
          role="region"
          aria-label="01 Swiss Grid"
          className="relative flex h-full flex-col justify-between border border-[var(--forma-border)] bg-[var(--forma-bg)] text-[var(--forma-fg)] transition-colors"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(225,37,27,0.14) 1px, transparent 1px)",
            backgroundSize: "25% 100%",
            outline: activeTheme === "swiss" ? "2px solid var(--forma-accent)" : undefined,
            outlineOffset: activeTheme === "swiss" ? "3px" : undefined,
          }}
        >
          <div className="flex items-stretch border-b border-[var(--forma-border)]">
            <div className="flex-1 px-4 py-3 flex flex-col justify-between bg-[var(--forma-surface)]">
              <span className="forma-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--forma-accent)]">
                ZÜRICH · 1957
              </span>
              <span className="forma-display text-5xl font-bold leading-none tracking-[-0.05em] text-[var(--forma-fg)] mt-1">
                01
              </span>
            </div>
            <div className="w-12 bg-[var(--forma-accent)] flex flex-col items-center justify-between py-2.5 text-[var(--forma-accent-fg)] border-l border-[var(--forma-border)]">
              <span className="forma-mono text-[11px] font-bold">CH</span>
              <span className="block h-3.5 w-3.5 bg-white" />
            </div>
          </div>

          <div className="flex flex-1 flex-col justify-between gap-4 p-4">
            <div className="flex flex-col gap-1.5">
              <h3 className="forma-display text-xl font-bold tracking-[-0.03em] text-[var(--forma-fg)]">
                {locale === "vi" ? FORMA_THEME_META.swiss.nameVi : FORMA_THEME_META.swiss.name}
              </h3>
              <p className="text-xs leading-relaxed text-[var(--forma-muted)]">
                {locale === "vi"
                  ? "Giấy lưu trữ lạnh, 0px bóng đổ, lưới 12 cột sắc mảnh 1px & Đỏ Tín hiệu."
                  : "Cold archival paper, 0px shadow, 1px hairline 12-col raster & Signal Red."}
              </p>
            </div>

            <div className="flex flex-col gap-2.5 border-t border-[var(--forma-border-subtle)] pt-3">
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

      {/* 02 · BAUHAUS DESSAU 1925 */}
      <FormaProvider target="self" theme="bauhaus" mode="light" className="h-full">
        <div
          role="region"
          aria-label="02 Bauhaus Dessau"
          className="relative flex h-full flex-col justify-between border-2 border-[var(--forma-border)] bg-[var(--forma-bg)] text-[var(--forma-fg)]"
          style={{
            outline: activeTheme === "bauhaus" ? "2px solid var(--forma-secondary)" : undefined,
            outlineOffset: activeTheme === "bauhaus" ? "3px" : undefined,
          }}
        >
          <div className="grid grid-cols-3 border-b-2 border-[var(--forma-border)] h-[92px] bg-[var(--forma-surface)]">
            <div className="flex items-center justify-center border-r-2 border-[var(--forma-border)] bg-[var(--forma-bg)] p-2">
              <div className="h-12 w-12 bg-[var(--forma-accent)] border-2 border-[var(--forma-border)]" />
            </div>
            <div className="flex items-center justify-center border-r-2 border-[var(--forma-border)] bg-[var(--forma-surface)] p-2">
              <svg width="54" height="48" viewBox="0 0 54 48" aria-hidden="true">
                <polygon
                  points="27,3 51,45 3,45"
                  fill="#f2c200"
                  stroke="#141210"
                  strokeWidth="2.5"
                  strokeLinejoin="miter"
                />
              </svg>
            </div>
            <div className="flex items-center justify-center bg-[var(--forma-bg)] p-2">
              <div className="h-12 w-12 rounded-full bg-[var(--forma-secondary)] border-2 border-[var(--forma-border)]" />
            </div>
          </div>

          <div className="flex items-center justify-between border-b-2 border-[var(--forma-border)] bg-[var(--forma-surface-alt)] px-3.5 py-1.5 forma-mono text-[11px] font-bold uppercase">
            <span>02 · DESSAU · 1925</span>
            <span className="text-[var(--forma-secondary)]">■ ▲ ●</span>
          </div>

          <div className="flex flex-1 flex-col justify-between gap-4 p-4">
            <div className="flex flex-col gap-1.5">
              <h3 className="forma-display text-xl font-extrabold text-[var(--forma-fg)]">
                {locale === "vi" ? FORMA_THEME_META.bauhaus.nameVi : FORMA_THEME_META.bauhaus.name}
              </h3>
              <p className="text-xs leading-relaxed text-[var(--forma-muted)]">
                {locale === "vi"
                  ? "Giấy Dessau vàng kem, bố cục bất đối xứng 2px & bộ ba Kandinsky."
                  : "Warm Dessau paper, asymmetric 2px constructivist layout & Kandinsky triad."}
              </p>
            </div>

            <div className="flex flex-col gap-2.5 border-t-2 border-[var(--forma-border)] pt-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <Badge variant="secondary">TRIAD</Badge>
                <Badge variant="tertiary">2PX INK</Badge>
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

      {/* 03 · NEO-BRUTALISM */}
      <FormaProvider target="self" theme="brutal" mode="light" className="h-full">
        <div
          role="region"
          aria-label="03 Neo-Brutalism"
          className="relative flex h-full flex-col justify-between border-[3px] border-[var(--forma-border)] bg-[var(--forma-accent)] text-[var(--forma-accent-fg)]"
          style={{
            boxShadow: "6px 6px 0px #000000",
            outline: activeTheme === "brutal" ? "3px solid var(--forma-secondary)" : undefined,
            outlineOffset: activeTheme === "brutal" ? "5px" : undefined,
          }}
        >
          <div className="flex items-center justify-between border-b-[3px] border-[var(--forma-border)] bg-[var(--forma-fg)] px-3.5 py-2 text-[var(--forma-accent)] forma-mono text-[11px] font-extrabold uppercase tracking-[0.08em]">
            <span>03 · BRUTAL // RAW</span>
            <span className="bg-[var(--forma-secondary)] text-[var(--forma-secondary-fg)] px-1.5 py-0.5 font-black">
              6PX HARD
            </span>
          </div>

          <div className="flex flex-1 flex-col justify-between gap-4 p-4">
            <div className="flex flex-col gap-2">
              <h3 className="forma-display text-2xl font-black uppercase leading-none tracking-[-0.04em] text-[var(--forma-fg)]">
                {locale === "vi" ? FORMA_THEME_META.brutal.nameVi : FORMA_THEME_META.brutal.name}
              </h3>
              <div className="border-[3px] border-[var(--forma-border)] bg-[var(--forma-surface)] p-2.5 text-xs font-semibold leading-snug text-[var(--forma-fg)] shadow-[4px_4px_0px_#000000]">
                {locale === "vi"
                  ? "Viền đen 3px, bóng cứng 6px & chế độ Dark dịu mắt chuẩn tương phản."
                  : "3px ink stroke, 6px solid hard shadow & glare-free calibrated Dark mode."}
              </div>
            </div>

            <div className="flex flex-col gap-2.5 pt-1">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary">3PX INK</Badge>
                <Badge variant="tertiary">DARK OK</Badge>
              </div>
              <Button
                size="sm"
                variant="outline"
                onClick={() => onSelectTheme("brutal")}
                className="w-full"
              >
                {activateLabel("brutal")}
              </Button>
            </div>
          </div>
        </div>
      </FormaProvider>

      {/* 04 · TERMINAL TUI */}
      <FormaProvider target="self" theme="tui" mode="dark" className="h-full">
        <div
          role="region"
          aria-label="04 Terminal TUI"
          className="relative flex h-full flex-col justify-between border border-[var(--forma-accent)] bg-[var(--forma-bg)] text-[var(--forma-fg)] forma-mono"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(34,229,132,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,229,132,0.06) 1px, transparent 1px)",
            backgroundSize: "12px 16px",
            outline: activeTheme === "tui" ? "2px solid var(--forma-secondary)" : undefined,
            outlineOffset: activeTheme === "tui" ? "3px" : undefined,
          }}
        >
          <div className="border-b border-dashed border-[var(--forma-border)] bg-[var(--forma-surface)] px-2.5 py-1.5 text-[11px] font-bold tracking-[0.04em] text-[var(--forma-accent)] whitespace-nowrap overflow-hidden">
            ┌─[ 04 TUI ]────────────[TTY0]─┐
          </div>

          <div className="flex flex-1 flex-col justify-between gap-3 p-3.5">
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between text-[11px]">
                <span className="bg-[var(--forma-accent)] text-[var(--forma-accent-fg)] px-1.5 py-0.5 font-bold">
                  INVERTED
                </span>
                <span className="text-[var(--forma-secondary)] font-bold">PID:4096</span>
              </div>

              <h3 className="text-base font-bold uppercase tracking-[0.04em] text-[var(--forma-accent)]">
                &gt; {locale === "vi" ? "TUI MẬT ĐỘ CAO" : "TERMINAL TUI"}
              </h3>

              <div className="border border-[var(--forma-border)] bg-[var(--forma-surface)] p-2 text-[11px] leading-[1.45] text-[var(--forma-fg)]">
                <div><span className="text-[var(--forma-accent)]">$</span> font: ibm-plex-mono</div>
                <div><span className="text-[var(--forma-secondary)]">!</span> pane: ┌─[BOX-DRAW]─┐</div>
                <div><span className="text-[var(--forma-tertiary)]">●</span> mode: cli // ratatui</div>
              </div>
            </div>

            <div className="flex flex-col gap-2 border-t border-dashed border-[var(--forma-border)] pt-2.5">
              <div className="flex flex-wrap items-center justify-between gap-1 text-[11px] text-[var(--forma-secondary)]">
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
                  ? "ACTIVE ✓"
                  : locale === "vi"
                    ? "MỞ TUI ↵"
                    : "ATTACH ↵"}
              </Button>
            </div>
          </div>

          <div className="flex items-center justify-between px-2.5 pb-1.5 text-[11px] text-[var(--forma-border)] select-none">
            <span>└─</span>
            <span className="flex-1 overflow-hidden whitespace-nowrap px-1">
              ────────────────────────────────────
            </span>
            <span>─┘</span>
          </div>
        </div>
      </FormaProvider>

      {/* 05 · KINETIC EXHIBITION POSTER */}
      <FormaProvider target="self" theme="poster" mode="light" className="h-full">
        <div
          role="region"
          aria-label="05 Kinetic Poster"
          className="relative flex h-full flex-col justify-between overflow-hidden border-2 border-[var(--forma-border)] bg-[var(--forma-secondary)] text-[var(--forma-secondary-fg)]"
          style={{
            outline: activeTheme === "poster" ? "2px solid var(--forma-accent)" : undefined,
            outlineOffset: activeTheme === "poster" ? "3px" : undefined,
          }}
        >
          <div className="flex items-center justify-between bg-[var(--forma-accent)] px-3.5 py-1.5 border-b-2 border-[var(--forma-border)] forma-mono text-[11px] font-extrabold uppercase tracking-[0.1em] text-[var(--forma-accent-fg)]">
            <span>05 · KUNSTHALLE</span>
            <span>DIN √2</span>
          </div>

          <div
            aria-hidden="true"
            className="absolute right-3 top-12 flex h-14 w-14 -rotate-12 flex-col items-center justify-center rounded-full border-2 border-[var(--forma-border)] bg-[var(--forma-accent)] text-center text-[11px] font-black uppercase leading-tight text-[var(--forma-accent-fg)]"
          >
            <span>BSL</span>
            <span>26</span>
          </div>

          <div className="flex flex-1 flex-col justify-between gap-4 p-4">
            <div className="flex flex-col gap-2 pr-14 pt-1">
              <span className="forma-mono text-[11px] font-bold uppercase tracking-[0.14em] opacity-85">
                EXHIBITION NO. 05
              </span>
              <h3 className="forma-display text-2xl sm:text-3xl font-extrabold uppercase leading-[1.06] text-white">
                {locale === "vi" ? "ÁP-PHÍCH ĐỘNG" : "KINETIC POSTER"}
              </h3>
            </div>

            <p className="text-xs leading-relaxed text-white/90 border-t border-white/35 pt-2.5">
              {locale === "vi"
                ? "Tương phản Kunsthalle Xanh Cobalt + Chu Sa, bố cục áp-phích toàn chiều ngang."
                : "Full-bleed Cobalt & Vermilion contrast, giant exhibition band & museum seal."}
            </p>

            <div className="flex flex-col gap-2">
              <Button
                size="sm"
                variant="primary"
                onClick={() => onSelectTheme("poster")}
                className="w-full"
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
  const [copiedQuick, setCopiedQuick] = React.useState(false);

  const activeBoard = HERO_BOARDS[locale][boardIdx % 2];

  const handleSelectMovement = (id: FormaTheme) => {
    setTheme(id);
    if (id === "tui") {
      setMode("dark");
    }
  };

  const copyQuickInstall = async () => {
    try {
      await navigator.clipboard?.writeText(SHADCN_QUICK_ADD);
    } catch {
      // ignore
    }
    setCopiedQuick(true);
    window.setTimeout(() => setCopiedQuick(false), 1600);
  };

  return (
    <div className="flex flex-col gap-12">
      {/* Movement-Adaptive Structural Hero Banner */}
      <section className="forma-hero-stage border-b-[var(--forma-border-width)] border-[var(--forma-border)] pb-10">
        <div className="forma-hero-copy flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="accent" dot>
              v{APP_VERSION}
            </Badge>
            <span className="forma-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--forma-muted)] leading-snug">
              {t.hero.eyebrow}
            </span>
          </div>

          <KineticHeadline
            as="h1"
            effect="mechanical"
            accentWordIndex={1}
            text={t.hero.title}
            className="text-4xl sm:text-5xl xl:text-6xl"
          />

          <p className="max-w-2xl text-base text-[var(--forma-muted)] leading-relaxed">
            {t.hero.subtitle}
          </p>

          {/* Primary shadcn install strip — works 100% out of the box */}
          <div className="forma-inset flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-3 py-2.5">
            <div className="flex flex-col gap-0.5 min-w-0">
              <span className="forma-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--forma-accent)]">
                {t.hero.installLabel}
              </span>
              <code className="forma-mono text-xs text-[var(--forma-fg)] truncate">
                {SHADCN_QUICK_ADD}
              </code>
            </div>
            <Button
              size="sm"
              variant="secondary"
              onClick={copyQuickInstall}
              className="shrink-0"
            >
              {copiedQuick
                ? locale === "vi"
                  ? "✓ ĐÃ SAO CHÉP"
                  : "✓ COPIED"
                : locale === "vi"
                  ? "SAO CHÉP"
                  : "COPY"}
            </Button>
          </div>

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
            {t.hero.stats.map((stat) => (
              <div key={stat.k} className="forma-panel forma-kpi-cell px-3 py-2.5">
                <div className="text-[11px] font-semibold text-[var(--forma-muted)]">
                  {stat.k}
                </div>
                <div className="text-lg sm:text-xl font-bold text-[var(--forma-fg)] forma-tabular">
                  {stat.v}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="forma-hero-visual flex flex-col gap-4">
          <SplitFlapBoard
            lines={activeBoard}
            columns={18}
            rows={4}
            size="sm"
            variant="departure"
            transition="wave"
            rowAccents={["default", "default", "default", "accent"]}
            showSoundToggle
            header={
              locale === "vi"
                ? "BẢNG LẬT CƠ KHÍ · TRỰC TIẾP"
                : "MECHANICAL SPLIT-FLAP · LIVE"
            }
            footer={
              locale === "vi"
                ? "CHUẨN SOLARI DI UDINE / VESTABOARD"
                : "SOLARI DI UDINE / VESTABOARD SPEC"
            }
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

      <DataTickerBar inverted items={[...t.hero.ticker]} />

      {/* Section 01: 5 Movements side-by-side museum poster comparison */}
      <section id="five-movements" className="flex flex-col gap-5">
        <div className="forma-section-head">
          <h2 className="forma-display text-2xl sm:text-3xl font-bold text-[var(--forma-fg)]">
            {t.fiveMovementsTitle}
          </h2>
          <p className="max-w-3xl text-sm text-[var(--forma-muted)]">
            {t.fiveMovementsDesc}
          </p>
        </div>

        {/* Differentiator Proof Strip: Toggle Neo-Brutal Off Instantly + Exclusive Bauhaus + Keyboard Hotkeys */}
        <div className="forma-frame flex flex-col lg:flex-row lg:items-center justify-between gap-3 bg-[var(--forma-surface)] px-4 py-3">
          <div className="flex flex-col gap-1">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent">1 API · 5 MOVEMENTS</Badge>
              <span className="forma-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--forma-muted)]">
                {locale === "vi"
                  ? "BẬT / TẮT NEO-BRUTAL TỨC THÌ · BAUHAUS ĐỘC QUYỀN · PHÍM [1–5]"
                  : "TOGGLE NEO-BRUTAL OFF INSTANTLY · EXCLUSIVE BAUHAUS · KEYS [1–5]"}
              </span>
            </div>
            <p className="text-xs text-[var(--forma-muted)] leading-relaxed">
              {locale === "vi"
                ? "Không bị khóa cứng trong một kiểu Neo-Brutal duy nhất: chuyển đổi tức thì sang Lưới Thụy Sĩ tinh gọn, Bauhaus Dessau bất đối xứng, TUI phím tắt hoặc Neo-Brutal Dark dịu mắt mà không sửa một dòng JSX."
                : "Never locked into a single Neo-Brutal skin: switch cleanly to razor-sharp Swiss Grid, exclusive Constructivist Bauhaus Dessau, keyboard-first TUI, or glare-free Brutal Dark without touching a single line of JSX."}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Button
              size="sm"
              variant={theme === "brutal" ? "secondary" : "primary"}
              onClick={() => setTheme(theme === "brutal" ? "swiss" : "brutal")}
            >
              {theme === "brutal"
                ? locale === "vi"
                  ? "TẮT BRUTAL → SWISS"
                  : "TURN OFF BRUTAL → SWISS"
                : locale === "vi"
                  ? "BẬT NEO-BRUTAL"
                  : "TRY NEO-BRUTAL"}
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                setTheme("brutal");
                setMode("dark");
              }}
            >
              {locale === "vi" ? "BRUTAL DARK DỊU MẮT" : "GLARE-FREE BRUTAL DARK"}
            </Button>
            <Button
              size="sm"
              variant={theme === "bauhaus" ? "secondary" : "outline"}
              onClick={() => {
                setTheme("bauhaus");
                setMode("light");
              }}
            >
              {locale === "vi" ? "■ ▲ ● BAUHAUS ĐỘC QUYỀN" : "■ ▲ ● EXCLUSIVE BAUHAUS"}
            </Button>
          </div>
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
          <div className="forma-section-head">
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
        <div className="forma-section-head">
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
              <p className="forma-display text-3xl sm:text-4xl font-bold leading-[1.15] text-[var(--forma-fg)]">
                Kiến trúc chữ Việt rõ dấu, sắc nét trên lưới Thụy Sĩ.
              </p>
              <p className="text-sm text-[var(--forma-muted)] leading-relaxed">
                Thử nghiệm dấu chồng phức tạp ở cỡ chữ nhỏ: <em>điều phối hệ thống dữ liệu mật độ cao, chuẩn mực thiết kế triển lãm &amp; đồng bộ thời gian thực</em> — <strong>Ế, Ệ, Ổ, Ộ, Ữ, Ẫ, Ỷ, Đ</strong>.
              </p>
            </div>
            <div className="md:col-span-5 forma-panel p-4 flex flex-col justify-between gap-3 forma-mono text-xs">
              <div className="text-[11px] font-bold uppercase text-[var(--forma-accent)]">
                MONO · IBM PLEX MONO · TABULAR
              </div>
              <div className="flex flex-col gap-1 text-[var(--forma-fg)]">
                <div>01 | ZÜRICH HB   | 14:07:58.5 | OK</div>
                <div>02 | HÀ NỘI SE1  | 19:30:00.0 | LIVE</div>
                <div>03 | TP.HCM SGN  | 09:12:44.2 | SYNC</div>
                <div>04 | ĐÀ NẴNG DAD | 20:15:11.8 | HOLD</div>
              </div>
              <div className="border-t border-[var(--forma-border-subtle)] pt-2 text-[11px] text-[var(--forma-muted)]">
                --forma-unit: 4px · line-height: 1.55 · zero clipping
              </div>
            </div>
          </div>
        </SwissGridSystem>
      </section>
    </div>
  );
}
