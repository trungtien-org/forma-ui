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
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function wrapTextPreserveAll(text: string, maxCharsPerLine: number): string[] {
  const safeMax = Math.max(8, maxCharsPerLine);
  const rawWords = text.trim().split(/\s+/).filter(Boolean);
  if (rawWords.length === 0) return [""];

  const tokens: string[] = [];
  for (const word of rawWords) {
    if (word.length <= safeMax) {
      tokens.push(word);
    } else {
      for (let i = 0; i < word.length; i += safeMax) {
        tokens.push(word.slice(i, i + safeMax));
      }
    }
  }

  const lines: string[] = [];
  let current = "";
  for (const token of tokens) {
    const candidate = current ? `${current} ${token}` : token;
    if (candidate.length <= safeMax) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = token;
    }
  }
  if (current) lines.push(current);
  return lines;
}

interface ExportPalette {
  bg: string;
  surfaceAlt: string;
  fg: string;
  muted: string;
  border: string;
  accent: string;
  accentFg: string;
  secondary: string;
  tertiary: string;
}

function getExportPalette(theme: FormaTheme, mode: "light" | "dark"): ExportPalette {
  if (theme === "bauhaus") {
    return mode === "dark"
      ? {
          bg: "#221e18",
          surfaceAlt: "#2d271f",
          fg: "#f5ebd6",
          muted: "#c2b69e",
          border: "#e6dac2",
          accent: "#e63939",
          accentFg: "#ffffff",
          secondary: "#2563eb",
          tertiary: "#f2c200",
        }
      : {
          bg: "#fbf5e6",
          surfaceAlt: "#e8dab8",
          fg: "#141210",
          muted: "#4b4437",
          border: "#141210",
          accent: "#d62828",
          accentFg: "#ffffff",
          secondary: "#1d4ed8",
          tertiary: "#f2c200",
        };
  }
  if (theme === "brutal") {
    return mode === "dark"
      ? {
          bg: "#1c1c20",
          surfaceAlt: "#252420",
          fg: "#f3f1ea",
          muted: "#b6b3a8",
          border: "#d6d2c4",
          accent: "#e8cf24",
          accentFg: "#111111",
          secondary: "#ff6b4a",
          tertiary: "#60a5fa",
        }
      : {
          bg: "#ffffff",
          surfaceAlt: "#fff4b8",
          fg: "#000000",
          muted: "#262626",
          border: "#000000",
          accent: "#ffe500",
          accentFg: "#000000",
          secondary: "#ff5a36",
          tertiary: "#3b82f6",
        };
  }
  if (theme === "tui") {
    return mode === "dark"
      ? {
          bg: "#0e141c",
          surfaceAlt: "#131c26",
          fg: "#d7f5e5",
          muted: "#8aa3b8",
          border: "#2a4354",
          accent: "#22e584",
          accentFg: "#060a0e",
          secondary: "#ffb000",
          tertiary: "#38bdf8",
        }
      : {
          bg: "#e8f0ea",
          surfaceAlt: "#cfdcd2",
          fg: "#071d12",
          muted: "#2a4739",
          border: "#17412d",
          accent: "#065f46",
          accentFg: "#e8f0ea",
          secondary: "#b45309",
          tertiary: "#0369a1",
        };
  }
  if (theme === "poster") {
    return mode === "dark"
      ? {
          bg: "#0b1026",
          surfaceAlt: "#121a3d",
          fg: "#ffffff",
          muted: "#b4c0e2",
          border: "#3d63ff",
          accent: "#ff4d00",
          accentFg: "#ffffff",
          secondary: "#0038ff",
          tertiary: "#121a3d",
        }
      : {
          bg: "#ffffff",
          surfaceAlt: "#ececf8",
          fg: "#07070b",
          muted: "#424256",
          border: "#07070b",
          accent: "#ff4d00",
          accentFg: "#ffffff",
          secondary: "#0038ff",
          tertiary: "#ececf8",
        };
  }
  return mode === "dark"
    ? {
        bg: "#121214",
        surfaceAlt: "#19191c",
        fg: "#f4f3ef",
        muted: "#a6a59e",
        border: "#d4d3ce",
        accent: "#e1251b",
        accentFg: "#ffffff",
        secondary: "#f4f3ef",
        tertiary: "#26262a",
      }
    : {
        bg: "#ffffff",
        surfaceAlt: "#efede7",
        fg: "#0e0e0e",
        muted: "#50504c",
        border: "#111111",
        accent: "#e1251b",
        accentFg: "#ffffff",
        secondary: "#111111",
        tertiary: "#dedbd2",
      };
}

function buildExportArtworkGroup(theme: FormaTheme, p: ExportPalette): string {
  if (theme === "bauhaus") {
    return `
      <line x1="16" y1="224" x2="304" y2="224" stroke="${p.border}" stroke-width="2"/>
      <line x1="48" y1="16" x2="48" y2="244" stroke="${p.border}" stroke-width="2"/>
      <circle cx="216" cy="96" r="72" fill="${p.secondary}" stroke="${p.border}" stroke-width="2.5"/>
      <rect x="48" y="108" width="116" height="116" fill="${p.accent}" stroke="${p.border}" stroke-width="2.5"/>
      <polygon points="170,68 278,224 106,224" fill="${p.tertiary}" fill-opacity="0.94" stroke="${p.border}" stroke-width="2.5" stroke-linejoin="miter"/>
      <line x1="28" y1="42" x2="292" y2="196" stroke="${p.border}" stroke-width="3"/>
      <circle cx="48" cy="108" r="7" fill="${p.bg}" stroke="${p.border}" stroke-width="2.5"/>
    `;
  }
  if (theme === "brutal") {
    return `
      <rect x="34" y="34" width="164" height="148" fill="#000000"/>
      <rect x="24" y="24" width="164" height="148" fill="${p.accent}" stroke="${p.border}" stroke-width="3.5"/>
      <rect x="148" y="96" width="144" height="132" fill="#000000"/>
      <rect x="138" y="86" width="144" height="132" fill="${p.secondary}" stroke="${p.border}" stroke-width="3.5"/>
      <rect x="52" y="144" width="110" height="28" fill="${p.bg}" stroke="${p.border}" stroke-width="3"/>
      <circle cx="210" cy="152" r="34" fill="${p.bg}" stroke="${p.border}" stroke-width="3.5"/>
      <line x1="196" y1="152" x2="224" y2="152" stroke="${p.border}" stroke-width="3.5"/>
      <line x1="210" y1="138" x2="210" y2="166" stroke="${p.border}" stroke-width="3.5"/>
      <path d="M266 36 H286 M276 26 V46" stroke="${p.fg}" stroke-width="3"/>
      <path d="M26 218 H46 M36 208 V228" stroke="${p.fg}" stroke-width="3"/>
    `;
  }
  if (theme === "tui") {
    return `
      <rect x="16" y="18" width="288" height="224" fill="${p.bg}" stroke="${p.border}" stroke-width="1.5"/>
      <line x1="64" y1="18" x2="64" y2="242" stroke="${p.border}" stroke-dasharray="3 4"/>
      <line x1="112" y1="18" x2="112" y2="242" stroke="${p.border}" stroke-dasharray="3 4"/>
      <line x1="160" y1="18" x2="160" y2="242" stroke="${p.border}" stroke-dasharray="3 4"/>
      <line x1="208" y1="18" x2="208" y2="242" stroke="${p.border}" stroke-dasharray="3 4"/>
      <line x1="256" y1="18" x2="256" y2="242" stroke="${p.border}" stroke-dasharray="3 4"/>
      <line x1="16" y1="66" x2="304" y2="66" stroke="${p.border}" stroke-dasharray="3 4"/>
      <line x1="16" y1="114" x2="304" y2="114" stroke="${p.border}" stroke-dasharray="3 4"/>
      <line x1="16" y1="162" x2="304" y2="162" stroke="${p.border}" stroke-dasharray="3 4"/>
      <line x1="16" y1="210" x2="304" y2="210" stroke="${p.border}" stroke-dasharray="3 4"/>
      <polyline points="32,190 76,190 76,138 124,138 124,84 196,84 196,154 244,154 244,62 288,62" fill="none" stroke="${p.accent}" stroke-width="2.5"/>
      <circle cx="196" cy="84" r="24" fill="none" stroke="${p.secondary}" stroke-width="1.5" stroke-dasharray="4 3"/>
      <circle cx="196" cy="84" r="5" fill="${p.secondary}"/>
      <rect x="32" y="32" width="88" height="22" fill="${p.accent}"/>
      <text x="40" y="47" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="${p.accentFg}">GRID 12x8</text>
      <text x="206" y="230" font-family="ui-monospace, monospace" font-size="10" fill="${p.muted}">X:196 Y:084</text>
    `;
  }
  if (theme === "poster") {
    return `
      <polygon points="36,236 164,20 278,20 150,236" fill="${p.secondary}"/>
      <polygon points="20,162 296,92 296,154 20,224" fill="${p.accent}"/>
      <circle cx="244" cy="68" r="38" fill="${p.bg}" stroke="${p.border}" stroke-width="2.5"/>
      <circle cx="244" cy="68" r="30" fill="none" stroke="${p.secondary}" stroke-width="1.5" stroke-dasharray="3 3"/>
      <text x="244" y="64" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="800" fill="${p.fg}">DIN √2</text>
      <text x="244" y="80" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10" font-weight="700" fill="${p.accent}">PRINT</text>
    `;
  }
  // Swiss concentric Müller-Brockmann quarter-arcs + Signal Red datum block + caliper ticks
  return `
    <path d="M 24 236 A 212 212 0 0 1 236 24 L 236 236 Z" fill="${p.surfaceAlt}"/>
    <path d="M 64 236 A 172 172 0 0 1 236 64" fill="none" stroke="${p.fg}" stroke-width="22"/>
    <path d="M 108 236 A 128 128 0 0 1 236 108" fill="none" stroke="${p.accent}" stroke-width="22"/>
    <path d="M 152 236 A 84 84 0 0 1 236 152" fill="none" stroke="${p.fg}" stroke-width="12"/>
    <rect x="236" y="24" width="60" height="60" fill="${p.accent}"/>
    <line x1="24" y1="236" x2="296" y2="236" stroke="${p.fg}" stroke-width="2"/>
    <line x1="276" y1="44" x2="296" y2="44" stroke="${p.fg}" stroke-width="1.5"/>
    <line x1="284" y1="72" x2="296" y2="72" stroke="${p.fg}" stroke-width="1"/>
    <line x1="276" y1="100" x2="296" y2="100" stroke="${p.fg}" stroke-width="1.5"/>
    <line x1="284" y1="128" x2="296" y2="128" stroke="${p.fg}" stroke-width="1"/>
    <line x1="276" y1="156" x2="296" y2="156" stroke="${p.fg}" stroke-width="1.5"/>
    <line x1="284" y1="184" x2="296" y2="184" stroke="${p.fg}" stroke-width="1"/>
    <line x1="276" y1="212" x2="296" y2="212" stroke="${p.fg}" stroke-width="1.5"/>
  `;
}

/**
 * Generates a 100% self-contained, XML-escaped DIN ISO 216 (1 : √2) exhibition poster SVG.
 * - Landscape (`split` / `art-left`): 990 × 700 (ratio 1.41429 = √2 within 0.005%)
 * - Portrait (`stacked`): 700 × 990 (ratio 1.41429 = √2 within 0.005%)
 * - Zero silent text truncation: long unspaced strings wrap cleanly across lines and scale to fit.
 */
function buildWorkshopSvg({
  kicker,
  headline,
  subhead,
  venue,
  date,
  theme,
  mode,
  layout,
  scale,
}: {
  kicker: string;
  headline: string;
  subhead: string;
  venue: string;
  date: string;
  theme: FormaTheme;
  mode: "light" | "dark";
  layout: PosterLayoutMode;
  scale: PosterScale;
}): string {
  const p = getExportPalette(theme, mode);
  const displayFont =
    theme === "tui"
      ? "IBM Plex Mono, Be Vietnam Pro, Noto Sans, ui-monospace, sans-serif"
      : "Space Grotesk, Be Vietnam Pro, Noto Sans, system-ui, sans-serif";
  const bodyFont =
    theme === "tui"
      ? "IBM Plex Mono, Be Vietnam Pro, Noto Sans, ui-monospace, sans-serif"
      : "Be Vietnam Pro, Noto Sans, system-ui, sans-serif";
  const kickerColor =
    theme === "brutal" && mode === "light" ? p.fg : p.accent;

  const isStacked = layout === "stacked";
  const isArtLeft = layout === "art-left";

  // Exact DIN ISO 216 (1 : √2) canvas dimensions
  const width = isStacked ? 700 : 990;
  const height = isStacked ? 990 : 700;

  const displayHeadline = theme === "poster" || theme === "tui" ? headline.toUpperCase() : headline;

  // Compute adaptive fontSize + wrapping so 100% of characters fit without ever truncating
  const availableTextWidth = isStacked ? width - 112 : 476;
  let fontSize =
    scale === "exhibition"
      ? isStacked
        ? 50
        : 44
      : scale === "compact"
        ? 34
        : isStacked
          ? 44
          : 40;

  const maxHeadlineHeight = isStacked ? 320 : 290;
  let maxHeadlineChars = Math.max(10, Math.floor(availableTextWidth / (fontSize * 0.72)));
  let headlineLines = wrapTextPreserveAll(displayHeadline, maxHeadlineChars);
  let lineHeight = Math.round(fontSize * 1.18);

  while (headlineLines.length * lineHeight > maxHeadlineHeight && fontSize > 18) {
    fontSize -= 2;
    lineHeight = Math.round(fontSize * 1.18);
    maxHeadlineChars = Math.max(10, Math.floor(availableTextWidth / (fontSize * 0.72)));
    headlineLines = wrapTextPreserveAll(displayHeadline, maxHeadlineChars);
  }

  const subheadChars = Math.max(24, Math.floor(availableTextWidth / (17 * 0.56)));
  const subheadLines = wrapTextPreserveAll(subhead, subheadChars);

  const textX = isArtLeft ? 454 : 56;
  const headlineStartY = isStacked ? 168 : 200;
  const subheadStartY = headlineStartY + headlineLines.length * lineHeight + 22;

  const artTransform = isStacked
    ? "translate(174 560) scale(1.1)"
    : isArtLeft
      ? "translate(54 202) scale(1.08)"
      : "translate(592 202) scale(1.08)";

  const footerY = height - 62;
  const borderWidth = theme === "brutal" ? 3 : theme === "bauhaus" || theme === "poster" ? 2 : 1.5;

  const headlineTspans = headlineLines
    .map(
      (line, idx) =>
        `<tspan x="${textX}" dy="${idx === 0 ? 0 : lineHeight}">${escapeXml(line)}</tspan>`,
    )
    .join("");

  const subheadTspans = subheadLines
    .map(
      (line, idx) =>
        `<tspan x="${textX}" dy="${idx === 0 ? 0 : 24}">${escapeXml(line)}</tspan>`,
    )
    .join("");

  const venueMaxChars = isStacked ? 28 : 54;
  const venueLines = wrapTextPreserveAll(venue, venueMaxChars);
  const venueTspans = venueLines
    .map(
      (line, idx) =>
        `<tspan x="56" dy="${idx === 0 ? 0 : 18}">${escapeXml(line)}</tspan>`,
    )
    .join("");

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="${escapeXml(headline)}">
  <rect width="${width}" height="${height}" fill="${p.bg}"/>
  <rect x="24" y="24" width="${width - 48}" height="${height - 48}" fill="none" stroke="${p.border}" stroke-width="${borderWidth}"/>
  <text x="56" y="72" font-family="IBM Plex Mono, Be Vietnam Pro, Noto Sans, sans-serif" font-size="14" font-weight="700" letter-spacing="1.2" fill="${kickerColor}">${escapeXml(kicker)}</text>
  <text x="${width - 56}" y="72" text-anchor="end" font-family="IBM Plex Mono, ui-monospace, monospace" font-size="14" font-weight="600" fill="${p.muted}">${escapeXml(date)}</text>
  <line x1="56" y1="92" x2="${width - 56}" y2="92" stroke="${p.border}" stroke-width="${borderWidth}"/>
  <text x="${textX}" y="${headlineStartY}" font-family="${displayFont}" font-size="${fontSize}" font-weight="700" fill="${p.fg}">${headlineTspans}</text>
  <text x="${textX}" y="${subheadStartY}" font-family="${bodyFont}" font-size="17" fill="${p.muted}">${subheadTspans}</text>
  <g transform="${artTransform}">
    ${buildExportArtworkGroup(theme, p)}
  </g>
  <line x1="56" y1="${footerY - 28}" x2="${width - 56}" y2="${footerY - 28}" stroke="${p.border}" stroke-width="${borderWidth}"/>
  <text x="56" y="${footerY}" font-family="${bodyFont}" font-size="14" font-weight="600" fill="${p.fg}">${venueTspans}</text>
  <text x="${width - 56}" y="${footerY}" text-anchor="end" font-family="IBM Plex Mono, ui-monospace, monospace" font-size="13" font-weight="700" fill="${p.muted}">DIN ISO 216 · ${width}×${height} (√2) · ${escapeXml(theme.toUpperCase())}</text>
</svg>`;
}

const SCALE_SIZE_CLASS: Record<PosterScale, string> = {
  compact: "text-3xl sm:text-4xl lg:text-[2.6rem]",
  standard: "text-4xl sm:text-5xl lg:text-[3.5rem]",
  exhibition: "text-4xl sm:text-6xl lg:text-[4.15rem]",
};

const SCALE_LEADING: Record<PosterScale, string> = {
  compact: "1.18",
  standard: "1.13",
  exhibition: "1.09",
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

function PosterGeometricArtwork({
  theme,
  scale,
}: {
  theme: FormaTheme;
  scale: PosterScale;
}) {
  const accentScale = scale === "exhibition" ? 1.03 : scale === "compact" ? 0.94 : 1;

  if (theme === "bauhaus") {
    return (
      <svg viewBox="0 0 320 260" aria-hidden="true" className="w-full h-auto block select-none">
        <g transform={`translate(160 130) scale(${accentScale}) translate(-160 -130)`}>
          <line x1="16" y1="224" x2="304" y2="224" stroke="var(--forma-border)" strokeWidth="2" />
          <line x1="48" y1="16" x2="48" y2="244" stroke="var(--forma-border)" strokeWidth="2" />
          <circle cx="216" cy="96" r="72" fill="var(--forma-secondary)" stroke="var(--forma-border)" strokeWidth="2.5" />
          <rect x="48" y="108" width="116" height="116" fill="var(--forma-accent)" stroke="var(--forma-border)" strokeWidth="2.5" />
          <polygon
            points="170,68 278,224 106,224"
            fill="var(--forma-tertiary)"
            fillOpacity="0.94"
            stroke="var(--forma-border)"
            strokeWidth="2.5"
            strokeLinejoin="miter"
          />
          <line x1="28" y1="42" x2="292" y2="196" stroke="var(--forma-border)" strokeWidth="3" />
          <circle cx="48" cy="108" r="7" fill="var(--forma-bg)" stroke="var(--forma-border)" strokeWidth="2.5" />
        </g>
      </svg>
    );
  }

  if (theme === "brutal") {
    return (
      <svg viewBox="0 0 320 260" aria-hidden="true" className="w-full h-auto block select-none">
        <g transform={`translate(160 130) scale(${accentScale}) translate(-160 -130)`}>
          <rect x="34" y="34" width="164" height="148" fill="#000000" />
          <rect x="24" y="24" width="164" height="148" fill="var(--forma-accent)" stroke="var(--forma-border)" strokeWidth="3.5" />
          <rect x="148" y="96" width="144" height="132" fill="#000000" />
          <rect x="138" y="86" width="144" height="132" fill="var(--forma-secondary)" stroke="var(--forma-border)" strokeWidth="3.5" />
          <rect x="52" y="144" width="110" height="28" fill="var(--forma-surface)" stroke="var(--forma-border)" strokeWidth="3" />
          <circle cx="210" cy="152" r="34" fill="var(--forma-surface)" stroke="var(--forma-border)" strokeWidth="3.5" />
          <line x1="196" y1="152" x2="224" y2="152" stroke="var(--forma-border)" strokeWidth="3.5" />
          <line x1="210" y1="138" x2="210" y2="166" stroke="var(--forma-border)" strokeWidth="3.5" />
          <path d="M266 36 H286 M276 26 V46" stroke="var(--forma-fg)" strokeWidth="3" />
          <path d="M26 218 H46 M36 208 V228" stroke="var(--forma-fg)" strokeWidth="3" />
        </g>
      </svg>
    );
  }

  if (theme === "tui") {
    return (
      <svg viewBox="0 0 320 260" aria-hidden="true" className="w-full h-auto block select-none">
        <rect x="16" y="18" width="288" height="224" fill="var(--forma-bg)" stroke="var(--forma-border)" strokeWidth="1.5" />
        {[64, 112, 160, 208, 256].map((x) => (
          <line key={x} x1={x} y1="18" x2={x} y2="242" stroke="var(--forma-border)" strokeDasharray="3 4" strokeWidth="1" />
        ))}
        {[66, 114, 162, 210].map((y) => (
          <line key={y} x1="16" y1={y} x2="304" y2={y} stroke="var(--forma-border)" strokeDasharray="3 4" strokeWidth="1" />
        ))}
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
    return (
      <svg viewBox="0 0 320 260" aria-hidden="true" className="w-full h-auto block select-none">
        <g transform={`translate(160 130) scale(${accentScale}) translate(-160 -130)`}>
          <polygon points="36,236 164,20 278,20 150,236" fill="var(--forma-secondary)" />
          <polygon points="20,162 296,92 296,154 20,224" fill="var(--forma-accent)" />
          <circle cx="244" cy="68" r="38" fill="var(--forma-surface)" stroke="var(--forma-border)" strokeWidth="2.5" />
          <circle cx="244" cy="68" r="30" fill="none" stroke="var(--forma-secondary)" strokeWidth="1.5" strokeDasharray="3 3" />
          <text x="244" y="64" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="11" fontWeight="800" fill="var(--forma-fg)">
            DIN √2
          </text>
          <text x="244" y="80" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="700" fill="var(--forma-accent)">
            PRINT
          </text>
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 320 260" aria-hidden="true" className="w-full h-auto block select-none">
      <g transform={`translate(160 130) scale(${accentScale}) translate(-160 -130)`}>
        {[24, 92, 160, 228, 296].map((x) => (
          <line key={x} x1={x} y1="14" x2={x} y2="246" stroke="var(--forma-border)" strokeOpacity="0.18" strokeWidth="1" />
        ))}
        <path d="M 24 236 A 212 212 0 0 1 236 24 L 236 236 Z" fill="var(--forma-surface-alt)" />
        <path d="M 64 236 A 172 172 0 0 1 236 64" fill="none" stroke="var(--forma-fg)" strokeWidth="22" />
        <path d="M 108 236 A 128 128 0 0 1 236 108" fill="none" stroke="var(--forma-accent)" strokeWidth="22" />
        <path d="M 152 236 A 84 84 0 0 1 236 152" fill="none" stroke="var(--forma-fg)" strokeWidth="12" />
        <rect x="236" y="24" width="60" height="60" fill="var(--forma-accent)" />
        <line x1="24" y1="236" x2="296" y2="236" stroke="var(--forma-fg)" strokeWidth="2" />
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
    <FormaProvider target="self" theme={movementId} mode={modePreview} className="h-full">
      <div
        className="forma-frame flex h-full flex-col justify-between gap-4 bg-[var(--forma-bg)] p-4 text-[var(--forma-fg)]"
        style={
          isActive
            ? { outline: "2px solid var(--forma-accent)", outlineOffset: "2px" }
            : undefined
        }
      >
        <div className="flex items-start justify-between gap-2 border-b border-[var(--forma-border-subtle)] pb-3">
          <div className="flex flex-col gap-0.5 min-w-0">
            <span className="forma-mono text-[11px] text-[var(--forma-muted)]">{meta.era}</span>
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
            {modePreview === "light"
              ? locale === "vi"
                ? "Tối"
                : "Dark"
              : locale === "vi"
                ? "Sáng"
                : "Light"}
          </button>
        </div>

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
            <Badge variant={checked ? "accent" : "outline"}>{checked ? "ON" : "OFF"}</Badge>
          </div>

          <GridMeter
            label={locale === "vi" ? "Tỷ lệ nhịp" : "Scale rhythm"}
            value={checked ? (tabVal === "grid" ? 64 : 76) : 32}
            segments={8}
          />
        </div>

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

  const [kicker, setKicker] = React.useState<string>(t.workshop.kicker);
  const [headline, setHeadline] = React.useState<string>(t.workshop.defaultHeadline);
  const [subhead, setSubhead] = React.useState<string>(t.workshop.defaultSubhead);
  const [venue, setVenue] = React.useState<string>(t.workshop.defaultVenue);
  const [date, setDate] = React.useState<string>(t.workshop.defaultDate);
  const [posterScale, setPosterScale] = React.useState<PosterScale>("standard");
  const [posterLayout, setPosterLayout] = React.useState<PosterLayoutMode>("split");
  const [exportStatus, setExportStatus] = React.useState<{ ok: boolean; msg: string } | null>(null);
  const [departureIdx, setDepartureIdx] = React.useState(0);
  const [fastClock, setFastClock] = React.useState(false);
  const [labTab, setLabTab] = React.useState<"type" | "ruler">("type");

  // Sync default editorial copy when toggling locale unless the user customized it
  React.useEffect(() => {
    setKicker((prev) => {
      const defaults: string[] = [COPY.en.workshop.kicker, COPY.vi.workshop.kicker];
      return defaults.includes(prev) ? t.workshop.kicker : prev;
    });
    setHeadline((prev) => {
      const defaults: string[] = [COPY.en.workshop.defaultHeadline, COPY.vi.workshop.defaultHeadline];
      return defaults.includes(prev) ? t.workshop.defaultHeadline : prev;
    });
    setSubhead((prev) => {
      const defaults: string[] = [COPY.en.workshop.defaultSubhead, COPY.vi.workshop.defaultSubhead];
      return defaults.includes(prev) ? t.workshop.defaultSubhead : prev;
    });
    setVenue((prev) => {
      const defaults: string[] = [COPY.en.workshop.defaultVenue, COPY.vi.workshop.defaultVenue];
      return defaults.includes(prev) ? t.workshop.defaultVenue : prev;
    });
    setDate((prev) => {
      const defaults: string[] = [COPY.en.workshop.defaultDate, COPY.vi.workshop.defaultDate];
      return defaults.includes(prev) ? t.workshop.defaultDate : prev;
    });
  }, [locale, t.workshop]);

  const handleSelectMovement = (id: FormaTheme) => {
    setTheme(id);
    if (id === "tui") {
      setMode("dark");
    }
  };

  const handleExportPosterSvg = () => {
    try {
      const svg = buildWorkshopSvg({
        kicker: kicker.trim() || t.workshop.kicker,
        headline: headline.trim() || t.workshop.defaultHeadline,
        subhead: subhead.trim() || t.workshop.defaultSubhead,
        venue: venue.trim() || t.workshop.defaultVenue,
        date: date.trim() || t.workshop.defaultDate,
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
            ? `Đã tải tệp SVG tự chứa: ${filename} (${svg.length} bytes)`
            : `Downloaded self-contained SVG: ${filename} (${svg.length} bytes)`,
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

  const handlePrintPoster = () => {
    try {
      window.print();
    } catch {
      // ignore in headless
    }
  };

  const handleResetWorkshop = () => {
    setKicker(t.workshop.kicker);
    setHeadline(t.workshop.defaultHeadline);
    setSubhead(t.workshop.defaultSubhead);
    setVenue(t.workshop.defaultVenue);
    setDate(t.workshop.defaultDate);
    setPosterScale("standard");
    setPosterLayout("split");
    setExportStatus(null);
    setDensity("balanced");
    setTheme("swiss");
    setMode("light");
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
          HERO: PURE EDITORIAL EXHIBITION POSTER SHEET + SEPARATE WORKBENCH
          Zero marketing pitch, zero nav CTAs, zero dev meta inside the print sheet.
         ===================================================================== */}
      <section
        aria-label={locale === "vi" ? "Xưởng áp phích triển lãm" : "Editorial exhibition poster workshop"}
        className="flex flex-col gap-5"
      >
        {/* Mobile/Tablet Quick Movement Strip — OUTSIDE the poster sheet */}
        <div
          role="group"
          aria-label={t.workshop.movementLabel}
          className="forma-no-print flex lg:hidden flex-wrap items-center gap-1.5"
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
                    : "forma-touch-target inline-flex cursor-pointer items-center gap-1.5 border border-[var(--forma-border-subtle)] bg-[var(--forma-surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--forma-fg)]"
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch min-w-0">
          {/* PURE EDITORIAL PRINT SHEET (8 cols on desktop) */}
          <article
            data-forma-poster-sheet="true"
            aria-label={locale === "vi" ? "Tờ in áp phích triển lãm" : "Exhibition poster print sheet"}
            className="min-w-0 lg:col-span-8 forma-frame bg-[var(--forma-surface)] p-5 sm:p-9 lg:p-11 flex flex-col justify-between gap-7 relative overflow-hidden"
          >
            {/* Subtle Swiss drafting columns (excluded automatically in @media print & SVG export) */}
            <div
              aria-hidden="true"
              className="forma-poster-guide-grid pointer-events-none absolute inset-0 grid grid-cols-6 sm:grid-cols-12 opacity-20"
            >
              {Array.from({ length: 12 }).map((_, i) => (
                <div
                  key={i}
                  className="border-r border-[var(--forma-border-subtle)] last:border-r-0"
                />
              ))}
            </div>

            {/* Editorial Poster Masthead (Issue + Dates) */}
            <div className="relative z-10 flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--forma-border)] pb-3.5">
              <span className="forma-mono text-xs font-bold tracking-[0.08em] text-[var(--forma-accent)]">
                {kicker.trim() || t.workshop.kicker}
              </span>
              <span className="forma-mono forma-tabular text-xs font-semibold text-[var(--forma-muted)]">
                {date.trim() || t.workshop.defaultDate}
              </span>
            </div>

            {/* Monumental Editorial Typography + Interlocking Geometric Artwork */}
            <div
              data-poster-layout={posterLayout}
              className={
                posterLayout === "stacked"
                  ? "relative z-10 flex flex-col gap-6 py-3"
                  : "relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center py-3"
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
                  className={`forma-display font-bold text-[var(--forma-fg)] [overflow-wrap:anywhere] m-0 ${SCALE_SIZE_CLASS[posterScale]}`}
                  style={{ lineHeight: SCALE_LEADING[posterScale] }}
                >
                  {headline.trim() || t.workshop.defaultHeadline}
                </h1>
                <p className="m-0 max-w-[46ch] text-sm sm:text-base text-[var(--forma-muted)] leading-relaxed">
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
                      ? "w-full max-w-[270px]"
                      : "w-full max-w-[290px] sm:max-w-[330px]"
                  }
                >
                  <PosterGeometricArtwork theme={theme} scale={posterScale} />
                </div>
              </div>
            </div>

            {/* Editorial Colophon Footer (Venue + Print Ratio — ZERO dev/nav CTA inside print) */}
            <div className="relative z-10 flex flex-wrap items-baseline justify-between gap-3 border-t border-[var(--forma-border)] pt-4">
              <span className="text-xs sm:text-sm font-semibold text-[var(--forma-fg)]">
                {venue.trim() || t.workshop.defaultVenue}
              </span>
              <span className="forma-mono text-xs text-[var(--forma-muted)]">
                DIN ISO 216 · {locale === "vi" ? activeMeta.nameVi : activeMeta.name}
              </span>
            </div>
          </article>

          {/* WORKBENCH CONTROLS — COMPLETELY OUTSIDE THE POSTER SHEET (4 cols) */}
          <aside
            aria-label={locale === "vi" ? "Bảng chỉnh xưởng áp phích" : "Poster workshop controls"}
            className="forma-no-print min-w-0 max-w-full overflow-x-hidden lg:col-span-4 forma-surface bg-[var(--forma-surface)] p-4 sm:p-6 flex flex-col justify-between gap-4"
          >
            <div className="flex flex-col gap-4">
              {/* 1. Movement Switcher */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[var(--forma-fg)]">
                    {t.workshop.movementLabel}
                  </span>
                  <span className="forma-mono text-[11px] text-[var(--forma-muted)]">[1–5]</span>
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

              {/* 2. Editable Exhibition Title, Venue & Dates + Presets */}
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
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <Input
                    aria-label={t.workshop.venueLabel}
                    data-testid="poster-venue-input"
                    value={venue}
                    onChange={(e) => setVenue(e.target.value)}
                    placeholder={t.workshop.defaultVenue}
                  />
                  <Input
                    aria-label={t.workshop.dateLabel}
                    data-testid="poster-date-input"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    placeholder={t.workshop.defaultDate}
                  />
                </div>
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {t.workshop.presets.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => {
                        setKicker(preset.kicker);
                        setHeadline(preset.headline);
                        setSubhead(preset.subhead);
                        setVenue(preset.venue);
                        setDate(preset.date);
                        setExportStatus(null);
                      }}
                      className="cursor-pointer border border-[var(--forma-border-subtle)] bg-[var(--forma-bg)] px-2 py-1 text-[11px] font-medium text-[var(--forma-muted)] hover:border-[var(--forma-border)] hover:text-[var(--forma-fg)]"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 3. Layout, Scale & Rhythm */}
              <div className="flex flex-col gap-2.5">
                <div className="flex flex-col gap-1 min-w-0 max-w-full overflow-x-auto">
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

                <div className="flex flex-col gap-1 min-w-0 max-w-full overflow-x-auto">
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

                <div className="flex flex-col gap-1 min-w-0 max-w-full overflow-x-auto">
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

            {/* 4. Portable Output (Self-contained SVG + Print Sheet) & Canvas Tools */}
            <div className="flex flex-col gap-2.5 border-t border-[var(--forma-border-subtle)] pt-3.5">
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  size="sm"
                  variant="primary"
                  data-testid="poster-export-svg"
                  onClick={handleExportPosterSvg}
                >
                  {locale === "vi" ? "Tải SVG tờ in" : "Download SVG"}
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  data-testid="poster-print-btn"
                  onClick={handlePrintPoster}
                >
                  {locale === "vi" ? "In riêng tờ" : "Print Sheet"}
                </Button>
                <button
                  type="button"
                  data-testid="workshop-reset"
                  onClick={handleResetWorkshop}
                  className="ml-auto cursor-pointer text-xs font-medium text-[var(--forma-muted)] hover:text-[var(--forma-accent)] hover:underline"
                >
                  {t.workshop.resetLabel}
                </button>
              </div>

              {exportStatus ? (
                <div
                  data-testid="poster-export-status"
                  role={exportStatus.ok ? "status" : "alert"}
                  className={
                    exportStatus.ok
                      ? "forma-mono text-[11px] font-semibold text-[var(--forma-success)]"
                      : "forma-mono text-[11px] font-semibold text-[var(--forma-danger)]"
                  }
                >
                  {exportStatus.ok ? "✓ " : "! "}
                  {exportStatus.msg}
                </div>
              ) : null}

              <div className="flex flex-wrap items-center gap-1.5 pt-1">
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
            </div>
          </aside>
        </div>

        {/* Library Navigation & Intro Strip — OUTSIDE the editorial poster sheet */}
        <div className="forma-no-print flex flex-wrap items-center justify-between gap-3 border-y border-[var(--forma-border-subtle)] py-3.5 text-sm">
          <p className="m-0 text-[var(--forma-muted)] max-w-2xl">
            {t.workshop.libraryIntro}
          </p>
          <div className="flex flex-wrap items-center gap-2.5 min-w-0 max-w-full">
            <Button size="sm" variant="primary" onClick={() => onNavigate("components")}>
              {t.workshop.ctaBrowse} →
            </Button>
            <Button size="sm" variant="outline" onClick={() => onNavigate("studios")}>
              {t.workshop.ctaStudios}
            </Button>
            <a
              href={getDocHref("button")}
              onClick={(e) => {
                e.preventDefault();
                onOpenDoc("button");
              }}
              className="forma-mono text-xs font-semibold text-[var(--forma-muted)] hover:text-[var(--forma-accent)] hover:underline px-1"
            >
              {locale === "vi" ? "Tài liệu Button →" : "Button docs →"}
            </a>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 01: FIVE MOVEMENTS — REAL INTERACTIVE UI SPECIMENS
         ===================================================================== */}
      <section id="five-movements" className="forma-no-print flex flex-col gap-6">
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
      <section className="forma-no-print flex flex-col gap-8 border-t border-[var(--forma-border-subtle)] pt-12">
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
      <section className="forma-no-print border-t border-[var(--forma-border-subtle)] pt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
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
