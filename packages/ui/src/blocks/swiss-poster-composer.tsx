/**
 * @registry
 * name="swiss-poster-composer"
 * type="block"
 * title="SwissPosterComposer"
 * description="Interactive Swiss & Bauhaus Exhibition Poster Composer with live Müller-Brockmann 12-column grid, Kandinsky geometric overlays, DIN aspect ratio, and instant SVG export."
 * dependencies=""
 * registryDependencies="forma-provider, button, input, switch, forma-icons"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { Button } from "../components/button";
import { Input } from "../components/input";
import { Switch } from "../components/switch";
import { ExportSvgIcon } from "../icons/FormaIcon";

type PosterPalette = "zurich" | "bauhaus" | "vermilion" | "noir";

const PALETTES: Record<
  PosterPalette,
  {
    label: string;
    bg: string;
    fg: string;
    accent: string;
    secondary: string;
    tertiary: string;
  }
> = {
  zurich: {
    label: "Zürich Red",
    bg: "#f5f4ef",
    fg: "#0e0e0e",
    accent: "#e1251b",
    secondary: "#111111",
    tertiary: "#dedad0",
  },
  bauhaus: {
    label: "Dessau 1925",
    bg: "#f5efe0",
    fg: "#141414",
    accent: "#d62828",
    secondary: "#1d4ed8",
    tertiary: "#f2c200",
  },
  vermilion: {
    label: "Kunsthalle",
    bg: "#fbfbf6",
    fg: "#09090b",
    accent: "#ff4d00",
    secondary: "#0038ff",
    tertiary: "#e4e4e7",
  },
  noir: {
    label: "Carbon Noir",
    bg: "#0b0b0c",
    fg: "#f4f3ef",
    accent: "#ffde00",
    secondary: "#ff3b30",
    tertiary: "#27272a",
  },
};

export interface SwissPosterComposerProps {
  locale?: "en" | "vi";
  className?: string;
}

export function SwissPosterComposer({
  locale = "en",
  className,
}: SwissPosterComposerProps) {
  const [headline, setHeadline] = React.useState(
    locale === "vi" ? "KIẾN TRÚC CHỮ & LƯỚI" : "GRID & KINETIC FORM",
  );
  const [subhead, setSubhead] = React.useState(
    locale === "vi"
      ? "Triển lãm Đồ họa Thụy Sĩ — Bauhaus Dessau"
      : "International Typographic Exhibition · Zürich / Saigon",
  );
  const [issue, setIssue] = React.useState("NO. 04 / 2026");
  const [paletteId, setPaletteId] = React.useState<PosterPalette>("bauhaus");
  const [showGrid, setShowGrid] = React.useState(true);
  const [showGeometry, setShowGeometry] = React.useState(true);

  const pal = PALETTES[paletteId];

  const buildSvgMarkup = () => {
    const safeHeadline = headline
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    const safeSubhead = subhead
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    const safeIssue = issue
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 848" width="600" height="848">
  <rect width="600" height="848" fill="${pal.bg}"/>
  ${
    showGrid
      ? Array.from({ length: 6 })
          .map(
            (_, i) =>
              `<line x1="${40 + i * 104}" y1="0" x2="${40 + i * 104}" y2="848" stroke="${pal.accent}" stroke-opacity="0.22" stroke-dasharray="4 4"/>`,
          )
          .join("")
      : ""
  }
  ${
    showGeometry
      ? `<circle cx="430" cy="490" r="145" fill="${pal.secondary}"/>
         <rect x="64" y="450" width="210" height="210" fill="${pal.accent}"/>
         <polygon points="310,360 445,610 175,610" fill="${pal.tertiary}" fill-opacity="0.92"/>`
      : ""
  }
  <line x1="40" y1="68" x2="560" y2="68" stroke="${pal.fg}" stroke-width="2"/>
  <text x="40" y="52" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="${pal.fg}">${safeIssue}</text>
  <text x="560" y="52" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="${pal.accent}">FORMA-UI · DIN A</text>
  <text x="40" y="168" font-family="Space Grotesk, Be Vietnam Pro, sans-serif" font-size="52" font-weight="700" fill="${pal.fg}">${safeHeadline.slice(0, 22)}</text>
  <text x="40" y="220" font-family="Be Vietnam Pro, sans-serif" font-size="20" fill="${pal.fg}" opacity="0.82">${safeSubhead.slice(0, 48)}</text>
  <line x1="40" y1="774" x2="560" y2="774" stroke="${pal.fg}" stroke-width="2"/>
  <text x="40" y="808" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="600" fill="${pal.fg}">12-COLUMN SWISS RASTER · √2 PROPORTION</text>
</svg>`;
  };

  const handleDownloadSvg = () => {
    const svg = buildSvgMarkup();
    const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `forma-poster-${paletteId}.svg`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className={cn("grid grid-cols-1 lg:grid-cols-12 gap-6", className)}>
      {/* Controls */}
      <div className="lg:col-span-5 forma-frame flex flex-col justify-between gap-5 p-5 bg-[var(--forma-surface)]">
        <div className="flex flex-col gap-4">
          <div>
            <span className="forma-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--forma-accent)]">
              DIN ISO 216 · 1 : 1.414
            </span>
            <h3 className="forma-display text-xl font-bold text-[var(--forma-fg)] mt-1">
              {locale === "vi"
                ? "Trình thiết kế Áp-phích Thụy Sĩ"
                : "Swiss Poster & Grid Composer"}
            </h3>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="forma-mono text-[11px] font-bold uppercase text-[var(--forma-muted)]">
              {locale === "vi" ? "TIÊU ĐỀ CHÍNH" : "DISPLAY HEADLINE"}
            </label>
            <Input
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="forma-mono text-[11px] font-bold uppercase text-[var(--forma-muted)]">
              {locale === "vi" ? "PHỤ ĐỀ TRIỂN LÃM" : "EXHIBITION SUBHEAD"}
            </label>
            <Input
              value={subhead}
              onChange={(e) => setSubhead(e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="forma-mono text-[11px] font-bold uppercase text-[var(--forma-muted)]">
              {locale === "vi" ? "MÃ SỐ ẤN PHẨM" : "SPECIMEN INDEX"}
            </label>
            <Input
              mono
              value={issue}
              onChange={(e) => setIssue(e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-2">
            <span className="forma-mono text-[11px] font-bold uppercase text-[var(--forma-muted)]">
              {locale === "vi" ? "BẢNG MÀU KIẾN TRÚC" : "COLOR SYSTEM"}
            </span>
            <div className="grid grid-cols-2 gap-2">
              {(Object.keys(PALETTES) as PosterPalette[]).map((id) => {
                const p = PALETTES[id];
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setPaletteId(id)}
                    className={cn(
                      "forma-interactive flex items-center justify-between px-2.5 py-2 text-xs font-bold",
                      paletteId === id
                        ? "bg-[var(--forma-fg)] text-[var(--forma-bg)]"
                        : "bg-[var(--forma-surface-alt)] text-[var(--forma-fg)]",
                    )}
                  >
                    <span>{p.label}</span>
                    <span className="flex gap-1">
                      <span
                        className="h-3 w-3 border border-black/30"
                        style={{ backgroundColor: p.accent }}
                      />
                      <span
                        className="h-3 w-3 border border-black/30"
                        style={{ backgroundColor: p.secondary }}
                      />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-2.5 pt-1">
            <Switch
              checked={showGrid}
              onCheckedChange={setShowGrid}
              label={
                locale === "vi"
                  ? "Hiện lưới 12 cột Müller-Brockmann"
                  : "Show Müller-Brockmann grid guides"
              }
            />
            <Switch
              checked={showGeometry}
              onCheckedChange={setShowGeometry}
              label={
                locale === "vi"
                  ? "Lớp hình học Kandinsky Bauhaus"
                  : "Kandinsky Bauhaus geometric layer"
              }
            />
          </div>
        </div>

        <Button variant="primary" onClick={handleDownloadSvg}>
          <ExportSvgIcon size={15} />
          <span>{locale === "vi" ? "XUẤT POSTER SVG" : "EXPORT DIN SVG"}</span>
        </Button>
      </div>

      {/* Live DIN Poster Canvas */}
      <div className="lg:col-span-7 flex items-center justify-center forma-panel p-4 sm:p-6">
        <div
          className="relative w-full max-w-full aspect-[1/1.414] overflow-hidden border-2 border-[var(--forma-border)] p-6 sm:p-8 flex flex-col justify-between shadow-none"
          style={{ maxWidth: "440px", backgroundColor: pal.bg, color: pal.fg }}
        >
          {showGrid ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 grid grid-cols-6 px-6 gap-2"
            >
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="h-full border-x border-dashed"
                  style={{ borderColor: `${pal.accent}44` }}
                />
              ))}
            </div>
          ) : null}

          <div className="relative z-10 flex flex-col gap-4">
            <div
              className="flex items-center justify-between border-b-2 pb-2 forma-mono text-[11px] font-bold uppercase tracking-[0.12em]"
              style={{ borderColor: pal.fg }}
            >
              <span>{issue}</span>
              <span style={{ color: pal.accent }}>DIN √2</span>
            </div>

            <h4 className="forma-display text-3xl sm:text-5xl font-bold uppercase leading-[1.03] tracking-[-0.03em] break-words">
              {headline}
            </h4>
            <p className="text-sm sm:text-base font-medium opacity-80 leading-snug max-w-[34ch]">
              {subhead}
            </p>
          </div>

          {showGeometry ? (
            <svg
              viewBox="0 0 360 220"
              aria-hidden="true"
              className="relative z-10 my-4 w-full"
            >
              <circle cx="255" cy="110" r="88" fill={pal.secondary} />
              <rect x="16" y="34" width="136" height="136" fill={pal.accent} />
              <polygon
                points="175,24 272,194 78,194"
                fill={pal.tertiary}
                fillOpacity="0.92"
              />
            </svg>
          ) : (
            <div className="flex-1" />
          )}

          <div
            className="relative z-10 flex items-center justify-between border-t-2 pt-2.5 forma-mono text-[11px] font-bold uppercase tracking-[0.12em]"
            style={{ borderColor: pal.fg }}
          >
            <span>FORMA-UI SYSTEM</span>
            <span>ZÜRICH · DESSAU · SAIGON</span>
          </div>
        </div>
      </div>
    </div>
  );
}
