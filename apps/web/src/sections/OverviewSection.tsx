import * as React from "react";
import {
  Badge,
  Button,
  CopyField,
  FORMA_THEMES,
  FORMA_THEME_META,
  FormaProvider,
  GridMeter,
  Input,
  LayoutRuler,
  SegmentedControl,
  SplitFlapBoard,
  Switch,
  SwissGridIcon,
  SwissRailwayClock,
  TypeScale,
  useForma,
  type FormaDensity,
  type FormaTheme,
} from "@trungtien-org/forma-ui";
import { ALL_SHOWCASE_ITEMS } from "../data/showcase-catalog";
import { APP_VERSION, COPY, type Locale, type NavSection } from "../i18n";

interface OverviewSectionProps {
  locale: Locale;
  onNavigate: (section: NavSection) => void;
  onOpenDoc: (slug: string) => void;
  getDocHref: (slug: string) => string;
}

const SHADCN_QUICK_ADD =
  "npx shadcn@latest add https://trungtien-org.github.io/forma-ui/r/forma-provider.json";

type PosterScale = "compact" | "standard" | "exhibition";
type PosterLayoutMode = "split" | "art-left" | "stacked";

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildWorkshopSvg({
  headline,
  subhead,
  theme,
  mode,
  layout,
  scale,
}: {
  headline: string;
  subhead: string;
  theme: FormaTheme;
  mode: "light" | "dark";
  layout: PosterLayoutMode;
  scale: PosterScale;
}): string {
  const palette: Record<FormaTheme, { bg: string; fg: string; accent: string; secondary: string; tertiary: string }> = {
    swiss:
      mode === "dark"
        ? { bg: "#0b0b0c", fg: "#f4f3ef", accent: "#e1251b", secondary: "#f4f3ef", tertiary: "#26262a" }
        : { bg: "#ffffff", fg: "#0e0e0e", accent: "#e1251b", secondary: "#111111", tertiary: "#efede7" },
    bauhaus:
      mode === "dark"
        ? { bg: "#221e18", fg: "#f5ebd6", accent: "#e63939", secondary: "#2563eb", tertiary: "#f2c200" }
        : { bg: "#fbf5e6", fg: "#141210", accent: "#d62828", secondary: "#1d4ed8", tertiary: "#f2c200" },
    brutal:
      mode === "dark"
        ? { bg: "#1c1c20", fg: "#f3f1ea", accent: "#e8cf24", secondary: "#ff6b4a", tertiary: "#252420" }
        : { bg: "#ffffff", fg: "#000000", accent: "#ffe500", secondary: "#ff5a36", tertiary: "#fff4b8" },
    tui:
      mode === "dark"
        ? { bg: "#0e141c", fg: "#d7f5e5", accent: "#22e584", secondary: "#ffb000", tertiary: "#131c26" }
        : { bg: "#e8f0ea", fg: "#071d12", accent: "#065f46", secondary: "#b45309", tertiary: "#cfdcd2" },
    poster:
      mode === "dark"
        ? { bg: "#0b1026", fg: "#ffffff", accent: "#ff4d00", secondary: "#0038ff", tertiary: "#121a3d" }
        : { bg: "#ffffff", fg: "#07070b", accent: "#ff4d00", secondary: "#0038ff", tertiary: "#ececf8" },
  };
  const p = palette[theme];
  const fontSize = scale === "exhibition" ? 56 : scale === "compact" ? 38 : 48;
  const textX = layout === "art-left" ? 380 : 48;
  const artX = layout === "art-left" ? 48 : layout === "stacked" ? 260 : 540;
  const artY = layout === "stacked" ? 290 : 120;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 560" width="900" height="560">
  <rect width="900" height="560" fill="${p.bg}"/>
  <rect x="20" y="20" width="860" height="520" fill="none" stroke="${p.fg}" stroke-width="2"/>
  <text x="48" y="64" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="${p.accent}">FORMA UI · ${theme.toUpperCase()} (${mode.toUpperCase()}) · ${layout.toUpperCase()}</text>
  <line x1="48" y1="80" x2="852" y2="80" stroke="${p.fg}" stroke-width="1.5"/>
  <text x="${textX}" y="176" font-family="Space Grotesk, Be Vietnam Pro, sans-serif" font-size="${fontSize}" font-weight="700" fill="${p.fg}">${escapeXml(headline.slice(0, 44))}</text>
  <text x="${textX}" y="226" font-family="Be Vietnam Pro, sans-serif" font-size="18" fill="${p.fg}" opacity="0.78">${escapeXml(subhead.slice(0, 74))}</text>
  <g transform="translate(${artX} ${artY})">
    <rect x="0" y="0" width="160" height="160" fill="${p.tertiary}" stroke="${p.fg}" stroke-width="2"/>
    <circle cx="195" cy="80" r="68" fill="${p.secondary}" stroke="${p.fg}" stroke-width="2"/>
    <rect x="16" y="106" width="110" height="72" fill="${p.accent}" stroke="${p.fg}" stroke-width="2"/>
  </g>
  <line x1="48" y1="490" x2="852" y2="490" stroke="${p.fg}" stroke-width="1.5"/>
  <text x="48" y="520" font-family="IBM Plex Mono, monospace" font-size="12" fill="${p.fg}" opacity="0.75">GENERATED LOCALLY BY FORMA UI POSTER WORKSHOP</text>
</svg>`;
}

const SCALE_SIZE_CLASS: Record<PosterScale, string> = {
  compact: "text-3xl sm:text-4xl lg:text-[2.75rem]",
  standard: "text-4xl sm:text-5xl lg:text-[3.75rem]",
  exhibition: "text-4xl sm:text-6xl lg:text-[4.4rem]",
};

const SCALE_LEADING: Record<PosterScale, string> = {
  compact: "1.18",
  standard: "1.12",
  exhibition: "1.08",
};

const MOVEMENT_SWATCH: Record<FormaTheme, string> = {
  swiss: "#e1251b",
  bauhaus: "#1d4ed8",
  brutal: "#ffe500",
  tui: "#22e584",
  poster: "#ff4d00",
};

const DEPARTURE_PRESETS: Record<
  Locale,
  Array<{ id: string; label: string; lines: string[] }>
> = {
  en: [
    {
      id: "zurich",
      label: "Zürich HB",
      lines: [
        "■ IC3 CHUR   14:07",
        "● IR36 BASEL 14:15",
        "▲ EC52 MILAN 14:33",
      ],
    },
    {
      id: "saigon",
      label: "Sài Gòn SE1",
      lines: [
        "■ SE1 HA NOI 19:30",
        "● SE4 DANANG 20:15",
        "▲ SPT2 PHANT 06:40",
      ],
    },
    {
      id: "studio",
      label: "Design System",
      lines: [
        "■ SWISS GRID 12COL",
        "● BAUHAUS 25 TRIAD",
        "▲ BRUTAL TUI POST ",
      ],
    },
  ],
  vi: [
    {
      id: "saigon",
      label: "Ga Sài Gòn",
      lines: [
        "■ SE1 HA NOI 19:30",
        "● SE4 DANANG 20:15",
        "▲ SPT2 PHANT 06:40",
      ],
    },
    {
      id: "zurich",
      label: "Zürich HB",
      lines: [
        "■ IC3 CHUR   14:07",
        "● IR36 BASEL 14:15",
        "▲ EC52 MILAN 14:33",
      ],
    },
    {
      id: "studio",
      label: "Trường phái",
      lines: [
        "■ THUY SI 12 COT  ",
        "● BAUHAUS DESSAU  ",
        "▲ BRUTAL TUI POST ",
      ],
    },
  ],
};

/**
 * Original architectural geometric SVG construction anchored directly to the poster grid.
 * Each of the 5 movements gets its own genuine geometric structure — never a generic icon.
 */
function PosterGeometricArtwork({
  theme,
  scale,
}: {
  theme: FormaTheme;
  scale: PosterScale;
}) {
  const accentScale = scale === "exhibition" ? 1.03 : scale === "compact" ? 0.94 : 1;

  if (theme === "bauhaus") {
    // Bauhaus Dessau 1925 — Constructivist intersecting Kandinsky geometric planes
    return (
      <svg
        viewBox="0 0 320 260"
        aria-hidden="true"
        className="w-full h-auto block select-none"
      >
        <g transform={`translate(160 130) scale(${accentScale}) translate(-160 -130)`}>
          {/* Structural drafting axes */}
          <line x1="16" y1="224" x2="304" y2="224" stroke="var(--forma-border)" strokeWidth="2" />
          <line x1="48" y1="16" x2="48" y2="244" stroke="var(--forma-border)" strokeWidth="2" />
          {/* Blue Kandinsky circle anchored upper-right */}
          <circle
            cx="216"
            cy="96"
            r="72"
            fill="var(--forma-secondary)"
            stroke="var(--forma-border)"
            strokeWidth="2.5"
          />
          {/* Red square lower-left */}
          <rect
            x="48"
            y="108"
            width="116"
            height="116"
            fill="var(--forma-accent)"
            stroke="var(--forma-border)"
            strokeWidth="2.5"
          />
          {/* Yellow triangle intersecting the diagonal */}
          <polygon
            points="170,68 278,224 106,224"
            fill="var(--forma-tertiary)"
            fillOpacity="0.94"
            stroke="var(--forma-border)"
            strokeWidth="2.5"
            strokeLinejoin="miter"
          />
          {/* Constructivist diagonal tie bar */}
          <line x1="28" y1="42" x2="292" y2="196" stroke="var(--forma-border)" strokeWidth="3" />
          <circle cx="48" cy="108" r="7" fill="var(--forma-bg)" stroke="var(--forma-border)" strokeWidth="2.5" />
        </g>
      </svg>
    );
  }

  if (theme === "brutal") {
    // Neo-Brutal — Raw cut-block offset plates with hard black shadow & crop marks
    return (
      <svg
        viewBox="0 0 320 260"
        aria-hidden="true"
        className="w-full h-auto block select-none"
      >
        <g transform={`translate(160 130) scale(${accentScale}) translate(-160 -130)`}>
          {/* Hard shadow + yellow slab */}
          <rect x="34" y="34" width="164" height="148" fill="#000000" />
          <rect
            x="24"
            y="24"
            width="164"
            height="148"
            fill="var(--forma-accent)"
            stroke="var(--forma-border)"
            strokeWidth="3.5"
          />
          {/* Coral offset plate */}
          <rect x="148" y="96" width="144" height="132" fill="#000000" />
          <rect
            x="138"
            y="86"
            width="144"
            height="132"
            fill="var(--forma-secondary)"
            stroke="var(--forma-border)"
            strokeWidth="3.5"
          />
          {/* Heavy geometric stripe & circular registration punch */}
          <rect
            x="52"
            y="144"
            width="110"
            height="28"
            fill="var(--forma-surface)"
            stroke="var(--forma-border)"
            strokeWidth="3"
          />
          <circle
            cx="210"
            cy="152"
            r="34"
            fill="var(--forma-surface)"
            stroke="var(--forma-border)"
            strokeWidth="3.5"
          />
          <line x1="196" y1="152" x2="224" y2="152" stroke="var(--forma-border)" strokeWidth="3.5" />
          <line x1="210" y1="138" x2="210" y2="166" stroke="var(--forma-border)" strokeWidth="3.5" />
          {/* Corner registration crosses */}
          <path d="M266 36 H286 M276 26 V46" stroke="var(--forma-fg)" strokeWidth="3" />
          <path d="M26 218 H46 M36 208 V228" stroke="var(--forma-fg)" strokeWidth="3" />
        </g>
      </svg>
    );
  }

  if (theme === "tui") {
    // High-Density TUI — Precision wireframe coordinate plane & vector reticle
    return (
      <svg
        viewBox="0 0 320 260"
        aria-hidden="true"
        className="w-full h-auto block select-none"
      >
        {/* Terminal bounding grid */}
        <rect
          x="16"
          y="18"
          width="288"
          height="224"
          fill="var(--forma-bg)"
          stroke="var(--forma-border)"
          strokeWidth="1.5"
        />
        {[64, 112, 160, 208, 256].map((x) => (
          <line
            key={x}
            x1={x}
            y1="18"
            x2={x}
            y2="242"
            stroke="var(--forma-border)"
            strokeDasharray="3 4"
            strokeWidth="1"
          />
        ))}
        {[66, 114, 162, 210].map((y) => (
          <line
            key={y}
            x1="16"
            y1={y}
            x2="304"
            y2={y}
            stroke="var(--forma-border)"
            strokeDasharray="3 4"
            strokeWidth="1"
          />
        ))}
        {/* Stepped typographic waveform & reticle */}
        <polyline
          points="32,190 76,190 76,138 124,138 124,84 196,84 196,154 244,154 244,62 288,62"
          fill="none"
          stroke="var(--forma-accent)"
          strokeWidth="2.5"
        />
        <circle cx="196" cy="84" r="24" fill="none" stroke="var(--forma-secondary)" strokeWidth="1.5" strokeDasharray="4 3" />
        <circle cx="196" cy="84" r="5" fill="var(--forma-secondary)" />
        <rect x="32" y="32" width="84" height="22" fill="var(--forma-accent)" />
        <text x="40" y="47" fontFamily="IBM Plex Mono, monospace" fontSize="11" fontWeight="700" fill="var(--forma-accent-fg)">
          GRID 12×8
        </text>
        <text x="208" y="230" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="var(--forma-muted)">
          X:196 Y:084
        </text>
      </svg>
    );
  }

  if (theme === "poster") {
    // Kinetic Exhibition Poster — Kunsthalle Basel diagonal Cobalt/Vermilion tension & clean seal
    return (
      <svg
        viewBox="0 0 320 260"
        aria-hidden="true"
        className="w-full h-auto block select-none"
      >
        <g transform={`translate(160 130) scale(${accentScale}) translate(-160 -130)`}>
          {/* Bold Cobalt diagonal exhibition monolith */}
          <polygon points="36,236 164,20 278,20 150,236" fill="var(--forma-secondary)" />
          {/* Intersecting Vermilion kinetic band */}
          <polygon points="20,162 296,92 296,154 20,224" fill="var(--forma-accent)" />
          {/* Crisp high-contrast exhibition seal */}
          <circle
            cx="244"
            cy="68"
            r="38"
            fill="var(--forma-surface)"
            stroke="var(--forma-border)"
            strokeWidth="2.5"
          />
          <circle
            cx="244"
            cy="68"
            r="30"
            fill="none"
            stroke="var(--forma-secondary)"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
          <text
            x="244"
            y="64"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="11"
            fontWeight="800"
            fill="var(--forma-fg)"
          >
            DIN √2
          </text>
          <text
            x="244"
            y="80"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="10"
            fontWeight="700"
            fill="var(--forma-accent)"
          >
            LIVE
          </text>
        </g>
      </svg>
    );
  }

  // Movement 01 — SWISS INTERNATIONAL STYLE (Zürich 1957 · Josef Müller-Brockmann)
  // Monumental concentric quarter-arcs locked to a mathematical datum square & caliper ticks
  return (
    <svg
      viewBox="0 0 320 260"
      aria-hidden="true"
      className="w-full h-auto block select-none"
    >
      <g transform={`translate(160 130) scale(${accentScale}) translate(-160 -130)`}>
        {/* Hairline 4-column drafting field */}
        {[24, 92, 160, 228, 296].map((x) => (
          <line
            key={x}
            x1={x}
            y1="14"
            x2={x}
            y2="246"
            stroke="var(--forma-border)"
            strokeOpacity="0.18"
            strokeWidth="1"
          />
        ))}
        {/* Monumental Müller-Brockmann concentric quarter arcs */}
        <path
          d="M 24 236 A 212 212 0 0 1 236 24 L 236 236 Z"
          fill="var(--forma-surface-alt)"
        />
        <path
          d="M 64 236 A 172 172 0 0 1 236 64"
          fill="none"
          stroke="var(--forma-fg)"
          strokeWidth="22"
        />
        <path
          d="M 108 236 A 128 128 0 0 1 236 108"
          fill="none"
          stroke="var(--forma-accent)"
          strokeWidth="22"
        />
        <path
          d="M 152 236 A 84 84 0 0 1 236 152"
          fill="none"
          stroke="var(--forma-fg)"
          strokeWidth="12"
        />
        {/* Signal Red architectural datum block & baseline rule */}
        <rect x="236" y="24" width="60" height="60" fill="var(--forma-accent)" />
        <line x1="24" y1="236" x2="296" y2="236" stroke="var(--forma-fg)" strokeWidth="2" />
        {/* Right-edge caliper ticks */}
        {[44, 72, 100, 128, 156, 184, 212].map((y, idx) => (
          <line
            key={y}
            x1={idx % 2 === 0 ? 276 : 284}
            y1={y}
            x2="296"
            y2={y}
            stroke="var(--forma-fg)"
            strokeWidth={idx % 2 === 0 ? 1.5 : 1}
          />
        ))}
      </g>
    </svg>
  );
}

/**
 * Interactive miniature control panel rendered identically inside each of the 5 movements
 * so users experience real buttons, toggles, inputs, and contrast in every movement.
 */
function MovementLiveCard({
  movementId,
  locale,
  isActive,
  onActivate,
}: {
  movementId: FormaTheme;
  locale: Locale;
  isActive: boolean;
  onActivate: (id: FormaTheme) => void;
}) {
  const [checked, setChecked] = React.useState(true);
  const [modePreview, setModePreview] = React.useState<"light" | "dark">(
    movementId === "tui" ? "dark" : "light",
  );
  const [tabVal, setTabVal] = React.useState<"grid" | "type">("grid");
  const meta = FORMA_THEME_META[movementId];

  return (
    <FormaProvider
      target="self"
      theme={movementId}
      mode={modePreview}
      className="h-full"
    >
      <div
        className="forma-frame flex h-full flex-col justify-between gap-4 bg-[var(--forma-bg)] p-4 text-[var(--forma-fg)]"
        style={
          isActive
            ? { outline: "2px solid var(--forma-accent)", outlineOffset: "2px" }
            : undefined
        }
      >
        {/* Top identity & Light/Dark mini toggle */}
        <div className="flex items-start justify-between gap-2 border-b border-[var(--forma-border-subtle)] pb-3">
          <div className="flex flex-col gap-0.5 min-w-0">
            <span className="forma-mono text-[11px] text-[var(--forma-muted)]">
              {meta.era}
            </span>
            <h3 className="forma-display text-lg font-bold text-[var(--forma-fg)] leading-tight">
              {locale === "vi" ? meta.nameVi : meta.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setModePreview((m) => (m === "light" ? "dark" : "light"))}
            aria-label={`Toggle ${meta.name} preview mode`}
            className="forma-touch-target forma-mono shrink-0 cursor-pointer border border-[var(--forma-border-subtle)] bg-[var(--forma-surface)] px-2 py-1 text-[11px] font-semibold text-[var(--forma-fg)]"
          >
            {modePreview === "light" ? (locale === "vi" ? "Tối" : "Dark") : locale === "vi" ? "Sáng" : "Light"}
          </button>
        </div>

        {/* Real interactive Forma components */}
        <div className="flex flex-col gap-3">
          <SegmentedControl
            size="sm"
            ariaLabel={`${meta.name} mode`}
            value={tabVal}
            onValueChange={setTabVal}
            options={[
              { value: "grid", label: locale === "vi" ? "Lưới" : "Grid" },
              { value: "type", label: locale === "vi" ? "Chữ" : "Type" },
            ]}
          />

          <div className="flex items-center justify-between gap-2 bg-[var(--forma-surface)] border border-[var(--forma-border-subtle)] px-2.5 py-2">
            <Switch
              checked={checked}
              onCheckedChange={setChecked}
              label={
                tabVal === "grid"
                  ? locale === "vi"
                    ? "Bám lưới 4px"
                    : "Snap 4px"
                  : locale === "vi"
                    ? "Rõ dấu Việt"
                    : "VI Diacritics"
              }
            />
            <Badge variant={checked ? "accent" : "outline"}>
              {checked ? "ON" : "OFF"}
            </Badge>
          </div>

          <GridMeter
            label={locale === "vi" ? "Tỷ lệ nhịp" : "Scale rhythm"}
            value={checked ? (tabVal === "grid" ? 64 : 76) : 32}
            segments={8}
          />
        </div>

        {/* Apply movement globally */}
        <Button
          size="sm"
          variant={isActive ? "secondary" : "primary"}
          onClick={() => onActivate(movementId)}
          className="w-full"
        >
          {isActive
            ? locale === "vi"
              ? "Đang áp dụng ✓"
              : "Active on page ✓"
            : locale === "vi"
              ? `Áp dụng ${meta.nameVi}`
              : `Use ${meta.name}`}
        </Button>
      </div>
    </FormaProvider>
  );
}

export function OverviewSection({
  locale,
  onNavigate,
  onOpenDoc,
  getDocHref,
}: OverviewSectionProps) {
  const t = COPY[locale];
  const {
    theme,
    setTheme,
    mode,
    setMode,
    toggleMode,
    density,
    setDensity,
    gridOverlay,
    toggleGridOverlay,
  } = useForma();

  const [headline, setHeadline] = React.useState<string>(t.workshop.defaultHeadline);
  const [subhead, setSubhead] = React.useState<string>(t.workshop.defaultSubhead);
  const [posterScale, setPosterScale] = React.useState<PosterScale>("standard");
  const [posterLayout, setPosterLayout] = React.useState<PosterLayoutMode>("split");
  const [exportStatus, setExportStatus] = React.useState<{ ok: boolean; msg: string } | null>(null);
  const [departureIdx, setDepartureIdx] = React.useState(0);
  const [fastClock, setFastClock] = React.useState(false);
  const [labTab, setLabTab] = React.useState<"type" | "ruler">("type");

  const handleExportPosterSvg = () => {
    try {
      const svg = buildWorkshopSvg({
        headline: headline.trim() || t.workshop.defaultHeadline,
        subhead,
        theme,
        mode,
        layout: posterLayout,
        scale: posterScale,
      });
      const filename = `forma-poster-${theme}-${posterLayout}.svg`;
      const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      setExportStatus({
        ok: true,
        msg:
          locale === "vi"
            ? `Đã xuất tệp cục bộ: ${filename} (${svg.length} bytes)`
            : `Exported local file: ${filename} (${svg.length} bytes)`,
      });
    } catch {
      setExportStatus({
        ok: false,
        msg:
          locale === "vi"
            ? "Không thể tạo tệp SVG trên trình duyệt này."
            : "Could not generate SVG download in this browser.",
      });
    }
  };

  // Sync default copy when user switches locale unless they customized it
  React.useEffect(() => {
    setHeadline((prev) => {
      const defaults: string[] = [
        COPY.en.workshop.defaultHeadline,
        COPY.vi.workshop.defaultHeadline,
      ];
      return defaults.includes(prev) ? t.workshop.defaultHeadline : prev;
    });
    setSubhead((prev) => {
      const defaults: string[] = [
        COPY.en.workshop.defaultSubhead,
        COPY.vi.workshop.defaultSubhead,
      ];
      return defaults.includes(prev) ? t.workshop.defaultSubhead : prev;
    });
  }, [locale, t.workshop.defaultHeadline, t.workshop.defaultSubhead]);

  const handleSelectMovement = (id: FormaTheme) => {
    setTheme(id);
    if (id === "tui") {
      setMode("dark");
    }
  };

  const activeMeta = FORMA_THEME_META[theme];
  const departures = DEPARTURE_PRESETS[locale];
  const activeDeparture = departures[departureIdx % departures.length];

  const counts = React.useMemo(() => {
    const foundation = ALL_SHOWCASE_ITEMS.filter((i) => i.category === "foundation").length;
    const baseUi = ALL_SHOWCASE_ITEMS.filter(
      (i) => i.kind === "ui" && i.category !== "foundation",
    ).length;
    const templates = ALL_SHOWCASE_ITEMS.filter((i) => i.category === "templates").length;
    const blocks = ALL_SHOWCASE_ITEMS.filter(
      (i) => i.kind === "block" && i.category !== "templates",
    ).length;
    return { total: ALL_SHOWCASE_ITEMS.length, foundation, baseUi, blocks, templates };
  }, []);

  return (
    <div className="flex flex-col gap-16 sm:gap-20">
      {/* =====================================================================
          HERO: ASYMMETRIC SWISS TYPOGRAPHIC POSTER WORKSHOP
          Typography + bespoke interlocking geometry is the hero; live controls sit beside it.
         ===================================================================== */}
      <section
        aria-label={locale === "vi" ? "Xưởng áp phích chữ tương tác" : "Interactive typographic poster workshop"}
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch"
      >
        {/* Asymmetric Exhibition Poster Canvas (8 cols on desktop) */}
        <div className="lg:col-span-8 forma-frame bg-[var(--forma-surface)] p-5 sm:p-8 lg:p-10 flex flex-col justify-between gap-6 relative overflow-hidden">
          {/* Subtle architectural 12-col inner guide lines (non-intrusive) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 grid grid-cols-6 sm:grid-cols-12 opacity-20"
          >
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className="border-r border-[var(--forma-border-subtle)] last:border-r-0"
              />
            ))}
          </div>

          {/* Poster Top Registration Line */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--forma-border)] pb-3">
            <span className="forma-mono text-xs font-semibold tracking-[0.06em] text-[var(--forma-accent)]">
              {t.workshop.kicker}
            </span>
            <span className="forma-mono text-xs text-[var(--forma-muted)]">
              {locale === "vi" ? activeMeta.nameVi : activeMeta.name} · {activeMeta.era}
            </span>
          </div>

          {/* Mobile/Tablet Above-the-Fold Named Movement Strip (< lg) — real names, never 01..05 */}
          <div
            role="group"
            aria-label={t.workshop.movementLabel}
            className="relative z-10 flex lg:hidden flex-wrap items-center gap-1.5"
          >
            {FORMA_THEMES.map((id) => {
              const meta = FORMA_THEME_META[id];
              const active = theme === id;
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleSelectMovement(id)}
                  className={
                    active
                      ? "forma-touch-target inline-flex cursor-pointer items-center gap-1.5 border border-[var(--forma-border)] bg-[var(--forma-accent)] px-2.5 py-1.5 text-xs font-semibold text-[var(--forma-accent-fg)]"
                      : "forma-touch-target inline-flex cursor-pointer items-center gap-1.5 border border-[var(--forma-border-subtle)] bg-[var(--forma-bg)] px-2.5 py-1.5 text-xs font-medium text-[var(--forma-fg)]"
                  }
                >
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 shrink-0 border border-black/25"
                    style={{
                      backgroundColor: MOVEMENT_SWATCH[id],
                      borderRadius: id === "bauhaus" || id === "poster" ? "9999px" : "0px",
                    }}
                  />
                  <span>{locale === "vi" ? meta.nameVi : meta.name}</span>
                </button>
              );
            })}
          </div>

          {/* Asymmetric Poster Body: Monumental Typography interlocked with Original Geometric Artwork */}
          <div
            data-poster-layout={posterLayout}
            className={
              posterLayout === "stacked"
                ? "relative z-10 flex flex-col gap-6 py-2"
                : "relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center py-2"
            }
          >
            <div
              className={
                posterLayout === "stacked"
                  ? "flex flex-col gap-4 min-w-0"
                  : posterLayout === "art-left"
                    ? "md:col-span-7 md:order-2 flex flex-col gap-4 min-w-0"
                    : "md:col-span-7 flex flex-col gap-4 min-w-0"
              }
            >
              <h1
                className={`forma-display font-bold text-[var(--forma-fg)] break-words m-0 ${SCALE_SIZE_CLASS[posterScale]}`}
                style={{ lineHeight: SCALE_LEADING[posterScale] }}
              >
                {headline.trim() || t.workshop.defaultHeadline}
              </h1>
              <p className="m-0 max-w-[48ch] text-sm sm:text-base text-[var(--forma-muted)] leading-relaxed">
                {subhead}
              </p>
            </div>

            <div
              className={
                posterLayout === "stacked"
                  ? "flex items-center justify-start min-w-0"
                  : posterLayout === "art-left"
                    ? "md:col-span-5 md:order-1 flex items-center justify-center min-w-0"
                    : "md:col-span-5 flex items-center justify-center min-w-0"
              }
            >
              <div
                className={
                  posterLayout === "stacked"
                    ? "w-full max-w-[260px]"
                    : "w-full max-w-[280px] sm:max-w-[320px]"
                }
              >
                <PosterGeometricArtwork theme={theme} scale={posterScale} />
              </div>
            </div>
          </div>

          {/* Poster Bottom Action Rail */}
          <div className="relative z-10 flex flex-col gap-2.5 border-t border-[var(--forma-border)] pt-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => onNavigate("components")}
                >
                  {t.workshop.ctaBrowse} →
                </Button>
                <Button
                  variant="outline"
                  size="md"
                  data-testid="poster-export-svg"
                  onClick={handleExportPosterSvg}
                >
                  {locale === "vi" ? "Xuất SVG" : "Export SVG"}
                </Button>
              </div>

              <a
                href={getDocHref("button")}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenDoc("button");
                }}
                className="forma-mono text-xs font-semibold text-[var(--forma-muted)] hover:text-[var(--forma-accent)] hover:underline"
              >
                {locale === "vi" ? "Thử tài liệu Button →" : "Inspect Button docs →"}
              </a>
            </div>
            {exportStatus ? (
              <div
                data-testid="poster-export-status"
                role={exportStatus.ok ? "status" : "alert"}
                className={
                  exportStatus.ok
                    ? "forma-mono text-xs font-semibold text-[var(--forma-success)]"
                    : "forma-mono text-xs font-semibold text-[var(--forma-danger)]"
                }
              >
                {exportStatus.ok ? "✓ " : "! "}
                {exportStatus.msg}
              </div>
            ) : null}
          </div>
        </div>

        {/* Live Poster Workbench Controls (4 cols on desktop) */}
        <aside
          aria-label={locale === "vi" ? "Bảng điều khiển xưởng áp phích" : "Poster workshop controls"}
          className="lg:col-span-4 forma-surface bg-[var(--forma-surface)] p-5 sm:p-6 flex flex-col justify-between gap-5"
        >
          <div className="flex flex-col gap-5">
            {/* 1. Movement Switcher — real readable names on every viewport */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[var(--forma-fg)]">
                  {t.workshop.movementLabel}
                </span>
                <span className="forma-mono text-[11px] text-[var(--forma-muted)]">
                  [1–5]
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-1.5">
                {FORMA_THEMES.map((id, idx) => {
                  const meta = FORMA_THEME_META[id];
                  const active = theme === id;
                  const isLast = idx === FORMA_THEMES.length - 1;
                  return (
                    <button
                      key={id}
                      type="button"
                      data-testid={`workshop-movement-${id}`}
                      aria-pressed={active}
                      onClick={() => handleSelectMovement(id)}
                      className={
                        active
                          ? `forma-touch-target inline-flex cursor-pointer items-center gap-2 border border-[var(--forma-border)] bg-[var(--forma-accent)] px-2.5 py-2 text-left text-xs font-semibold text-[var(--forma-accent-fg)] ${isLast ? "col-span-2 sm:col-span-1 lg:col-span-2" : ""}`
                          : `forma-touch-target inline-flex cursor-pointer items-center gap-2 border border-[var(--forma-border-subtle)] bg-[var(--forma-bg)] px-2.5 py-2 text-left text-xs font-medium text-[var(--forma-fg)] hover:border-[var(--forma-border)] ${isLast ? "col-span-2 sm:col-span-1 lg:col-span-2" : ""}`
                      }
                    >
                      <span
                        aria-hidden="true"
                        className="h-2.5 w-2.5 shrink-0 border border-black/25"
                        style={{
                          backgroundColor: MOVEMENT_SWATCH[id],
                          borderRadius: id === "bauhaus" || id === "poster" ? "9999px" : "0px",
                        }}
                      />
                      <span className="truncate">
                        {locale === "vi" ? meta.nameVi : meta.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Live Editable Headline + Vietnamese Diacritic Presets */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="poster-headline-input"
                className="text-xs font-semibold text-[var(--forma-fg)]"
              >
                {t.workshop.headlineLabel}
              </label>
              <Input
                id="poster-headline-input"
                data-testid="poster-headline-input"
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
                placeholder={t.workshop.defaultHeadline}
              />
              <div className="flex flex-wrap gap-1.5 pt-0.5">
                {t.workshop.presets.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      setHeadline(preset.headline);
                      setSubhead(preset.subhead);
                    }}
                    className="cursor-pointer border border-[var(--forma-border-subtle)] bg-[var(--forma-bg)] px-2 py-1 text-[11px] font-medium text-[var(--forma-muted)] hover:border-[var(--forma-border)] hover:text-[var(--forma-fg)]"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Poster Layout, Type Scale & Layout Rhythm */}
            <div className="flex flex-col gap-3">
              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-[var(--forma-fg)]">
                  {locale === "vi" ? "Bố cục áp phích" : "Poster Layout"}
                </span>
                <SegmentedControl
                  size="sm"
                  ariaLabel={locale === "vi" ? "Bố cục áp phích" : "Poster layout"}
                  value={posterLayout}
                  onValueChange={setPosterLayout}
                  options={[
                    { value: "split", label: locale === "vi" ? "Chữ trái" : "Split" },
                    { value: "art-left", label: locale === "vi" ? "Hình trái" : "Art Left" },
                    { value: "stacked", label: locale === "vi" ? "Xếp dọc" : "Stacked" },
                  ]}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-[var(--forma-fg)]">
                  {t.workshop.scaleLabel}
                </span>
                <SegmentedControl
                  size="sm"
                  ariaLabel={t.workshop.scaleLabel}
                  value={posterScale}
                  onValueChange={setPosterScale}
                  options={[
                    { value: "compact", label: locale === "vi" ? "Gọn" : "Compact" },
                    { value: "standard", label: locale === "vi" ? "Chuẩn" : "Standard" },
                    { value: "exhibition", label: locale === "vi" ? "Áp phích" : "Poster" },
                  ]}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-[var(--forma-fg)]">
                  {t.workshop.densityLabel}
                </span>
                <SegmentedControl
                  size="sm"
                  ariaLabel={t.workshop.densityLabel}
                  value={density}
                  onValueChange={(next: FormaDensity) => setDensity(next)}
                  options={[
                    { value: "compact", label: locale === "vi" ? "Gọn" : "Compact" },
                    { value: "balanced", label: locale === "vi" ? "Cân bằng" : "Balanced" },
                    { value: "exhibition", label: locale === "vi" ? "Thoáng" : "Exhibition" },
                  ]}
                />
              </div>
            </div>
          </div>

          {/* 4. Grid Overlay + Mode + Reset */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--forma-border-subtle)] pt-4">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                data-testid="workshop-grid-toggle"
                aria-pressed={gridOverlay}
                onClick={toggleGridOverlay}
                className={
                  gridOverlay
                    ? "forma-touch-target inline-flex cursor-pointer items-center gap-1.5 border border-[var(--forma-border)] bg-[var(--forma-fg)] px-2.5 py-1.5 text-xs font-semibold text-[var(--forma-bg)]"
                    : "forma-touch-target inline-flex cursor-pointer items-center gap-1.5 border border-[var(--forma-border-subtle)] bg-[var(--forma-bg)] px-2.5 py-1.5 text-xs font-medium text-[var(--forma-fg)] hover:border-[var(--forma-border)]"
                }
              >
                <SwissGridIcon size={13} />
                <span>{t.workshop.gridLabel}</span>
              </button>

              <button
                type="button"
                onClick={toggleMode}
                className="forma-touch-target inline-flex cursor-pointer items-center gap-1.5 border border-[var(--forma-border-subtle)] bg-[var(--forma-bg)] px-2.5 py-1.5 text-xs font-medium text-[var(--forma-fg)] hover:border-[var(--forma-border)]"
              >
                <span>
                  {mode === "light"
                    ? locale === "vi"
                      ? "Nền tối"
                      : "Dark"
                    : locale === "vi"
                      ? "Nền sáng"
                      : "Light"}
                </span>
              </button>
            </div>

            <button
              type="button"
              data-testid="workshop-reset"
              onClick={() => {
                setHeadline(t.workshop.defaultHeadline);
                setSubhead(t.workshop.defaultSubhead);
                setPosterScale("standard");
                setPosterLayout("split");
                setExportStatus(null);
                setDensity("balanced");
                setTheme("swiss");
                setMode("light");
              }}
              className="cursor-pointer text-xs font-medium text-[var(--forma-muted)] hover:text-[var(--forma-accent)] hover:underline"
            >
              {t.workshop.resetLabel}
            </button>
          </div>
        </aside>
      </section>

      {/* =====================================================================
          SECTION 01: FIVE MOVEMENTS — REAL INTERACTIVE UI SPECIMENS
         ===================================================================== */}
      <section id="five-movements" className="flex flex-col gap-6">
        <div className="forma-section-head max-w-3xl">
          <span className="forma-mono text-xs font-semibold text-[var(--forma-accent)]">
            {t.movementsSection.eyebrow}
          </span>
          <h2 className="forma-display text-2xl sm:text-3xl font-bold text-[var(--forma-fg)] m-0">
            {t.movementsSection.title}
          </h2>
          <p className="text-sm sm:text-base text-[var(--forma-muted)] leading-relaxed m-0">
            {t.movementsSection.desc}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-5 items-stretch">
          {FORMA_THEMES.map((id) => (
            <MovementLiveCard
              key={id}
              movementId={id}
              locale={locale}
              isActive={theme === id}
              onActivate={handleSelectMovement}
            />
          ))}
        </div>
      </section>

      {/* =====================================================================
          SECTION 02: LIVE INSTRUMENTS (SPLIT-FLAP + SBB CLOCK + TYPE/GRID LAB)
         ===================================================================== */}
      <section className="flex flex-col gap-8 border-t border-[var(--forma-border-subtle)] pt-12">
        <div className="forma-section-head max-w-3xl">
          <span className="forma-mono text-xs font-semibold text-[var(--forma-accent)]">
            {t.mechanicsSection.eyebrow}
          </span>
          <h2 className="forma-display text-2xl sm:text-3xl font-bold text-[var(--forma-fg)] m-0">
            {t.mechanicsSection.title}
          </h2>
          <p className="text-sm sm:text-base text-[var(--forma-muted)] leading-relaxed m-0">
            {t.mechanicsSection.desc}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Split-Flap Board (7 cols, 16 cols fits cleanly without horizontal clipping) */}
          <div className="lg:col-span-7 flex flex-col gap-3 min-w-0">
            <div className="overflow-x-auto">
              <SplitFlapBoard
                lines={activeDeparture.lines}
                columns={18}
                rows={3}
                size="sm"
                variant="departure"
                transition="wave"
                rowAccents={["default", "default", "accent"]}
                showSoundToggle
                header={
                  locale === "vi"
                    ? `BẢNG LẬT KHỞI HÀNH · ${activeDeparture.label.toUpperCase()}`
                    : `SOLARI DEPARTURE BOARD · ${activeDeparture.label.toUpperCase()}`
                }
                footer={
                  locale === "vi"
                    ? "Âm thanh tắt mặc định — chỉ bật khi nhấn nút loa"
                    : "Audio muted by default — click sound button to enable"
                }
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {departures.map((preset, idx) => (
                  <Button
                    key={preset.id}
                    size="sm"
                    variant={departureIdx % departures.length === idx ? "primary" : "outline"}
                    onClick={() => setDepartureIdx(idx)}
                  >
                    {preset.label}
                  </Button>
                ))}
              </div>
              <a
                href={getDocHref("split-flap-board")}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenDoc("split-flap-board");
                }}
                className="forma-mono text-xs font-semibold text-[var(--forma-muted)] hover:text-[var(--forma-accent)] hover:underline"
              >
                {locale === "vi" ? "Tài liệu SplitFlapBoard →" : "SplitFlapBoard docs →"}
              </a>
            </div>
          </div>

          {/* Hans Hilfiker SBB Clock (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-3 items-stretch">
            <SwissRailwayClock
              size={196}
              station={locale === "vi" ? "GA ZÜRICH HB · SBB" : "ZÜRICH HB · SBB"}
              speed={fastClock ? 6 : 1}
              className="w-full"
            />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <SegmentedControl
                size="sm"
                ariaLabel={locale === "vi" ? "Tốc độ đồng hồ SBB" : "SBB clock speed"}
                value={fastClock ? "6x" : "1x"}
                onValueChange={(v) => setFastClock(v === "6x")}
                options={[
                  { value: "1x", label: locale === "vi" ? "1× Thời gian thực" : "1× Real-time" },
                  { value: "6x", label: locale === "vi" ? "6× Xem dừng 1.5s" : "6× Demo 1.5s hold" },
                ]}
              />
              <a
                href={getDocHref("swiss-railway-clock")}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenDoc("swiss-railway-clock");
                }}
                className="forma-mono text-xs font-semibold text-[var(--forma-muted)] hover:text-[var(--forma-accent)] hover:underline"
              >
                {locale === "vi" ? "Chi tiết →" : "Docs →"}
              </a>
            </div>
          </div>
        </div>

        {/* Live Interactive TypeScale & LayoutRuler Workbench */}
        <div className="flex flex-col gap-4 pt-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <SegmentedControl
              ariaLabel={locale === "vi" ? "Chọn công cụ chữ hoặc lưới" : "Select typography or grid tool"}
              value={labTab}
              onValueChange={setLabTab}
              options={[
                { value: "type", label: locale === "vi" ? "Thang cỡ chữ (TypeScale)" : "Type Scale Specimen" },
                { value: "ruler", label: locale === "vi" ? "Thước lưới (LayoutRuler)" : "Asymmetric Grid Ruler" },
              ]}
            />
            <a
              href={getDocHref(labTab === "type" ? "type-scale" : "layout-ruler")}
              onClick={(e) => {
                e.preventDefault();
                onOpenDoc(labTab === "type" ? "type-scale" : "layout-ruler");
              }}
              className="forma-mono text-xs font-semibold text-[var(--forma-muted)] hover:text-[var(--forma-accent)] hover:underline"
            >
              {locale === "vi" ? "Mở tài liệu khối này →" : "Open block docs →"}
            </a>
          </div>

          {labTab === "type" ? (
            <TypeScale locale={locale} />
          ) : (
            <LayoutRuler locale={locale} />
          )}
        </div>
      </section>

      {/* =====================================================================
          SECTION 03: DEVELOPER ZONE — INSTALL, REAL COUNTS & NAVIGATION
         ===================================================================== */}
      <section className="border-t border-[var(--forma-border-subtle)] pt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 flex flex-col gap-3">
          <span className="forma-mono text-xs font-semibold text-[var(--forma-accent)]">
            {t.developerSection.eyebrow} · v{APP_VERSION}
          </span>
          <h2 className="forma-display text-2xl font-bold text-[var(--forma-fg)] m-0">
            {t.developerSection.title}
          </h2>
          <p className="text-sm text-[var(--forma-muted)] leading-relaxed m-0">
            {t.developerSection.desc}
          </p>

          <dl className="grid grid-cols-2 gap-x-6 gap-y-3 border-t border-[var(--forma-border-subtle)] pt-4 mt-2 text-xs">
            <div>
              <dt className="text-[var(--forma-muted)]">
                {locale === "vi" ? "Tổng mục Registry" : "Registry Items"}
              </dt>
              <dd className="forma-mono forma-tabular text-lg font-bold text-[var(--forma-fg)] m-0">
                {counts.total}
              </dd>
            </div>
            <div>
              <dt className="text-[var(--forma-muted)]">
                {locale === "vi" ? "Base UI + Nền tảng" : "Base UI + Foundation"}
              </dt>
              <dd className="forma-mono forma-tabular text-lg font-bold text-[var(--forma-fg)] m-0">
                {counts.baseUi} + {counts.foundation}
              </dd>
            </div>
            <div>
              <dt className="text-[var(--forma-muted)]">
                {locale === "vi" ? "Khối + Mẫu ứng dụng" : "Blocks + Templates"}
              </dt>
              <dd className="forma-mono forma-tabular text-lg font-bold text-[var(--forma-fg)] m-0">
                {counts.blocks} + {counts.templates}
              </dd>
            </div>
            <div>
              <dt className="text-[var(--forma-muted)]">
                {locale === "vi" ? "Icon SVG + AI Skills" : "SVG Icons + Skills"}
              </dt>
              <dd className="forma-mono forma-tabular text-lg font-bold text-[var(--forma-fg)] m-0">
                48 + 8
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-4 forma-surface bg-[var(--forma-surface)] p-5 sm:p-6">
          <CopyField
            value={SHADCN_QUICK_ADD}
            label={locale === "vi" ? "Cài lõi FormaProvider qua shadcn CLI" : "Install core FormaProvider via shadcn CLI"}
            copyLabel={locale === "vi" ? "Sao chép" : "Copy"}
            copiedLabel={locale === "vi" ? "Đã chép ✓" : "Copied ✓"}
            truncate
          />
          <p className="m-0 text-xs text-[var(--forma-muted)] leading-relaxed">
            {locale === "vi"
              ? "Các gói @trungtien-org/forma-ui và @trungtien-org/forma-ui-cli hiện phân phối qua GitHub và shadcn Registry JSON (chưa publish lên npmjs.org)."
              : "Scoped packages @trungtien-org/forma-ui and @trungtien-org/forma-ui-cli are distributed via GitHub and shadcn Registry JSON (not yet published on npmjs.org)."}
          </p>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <Button size="sm" variant="primary" onClick={() => onNavigate("components")}>
              {locale === "vi" ? "Danh mục thành phần" : "Component Index"}
            </Button>
            <Button size="sm" variant="outline" onClick={() => onNavigate("blocks")}>
              {locale === "vi" ? "Khối giao diện" : "Blocks"}
            </Button>
            <Button size="sm" variant="outline" onClick={() => onNavigate("templates")}>
              {locale === "vi" ? "Mẫu ứng dụng" : "Templates"}
            </Button>
            <Button size="sm" variant="outline" onClick={() => onNavigate("skills")}>
              {locale === "vi" ? "CLI, MCP & Skills" : "CLI, MCP & Skills"}
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
