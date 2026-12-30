/**
 * @registry
 * name="split-flap-studio"
 * type="block"
 * title="SplitFlapStudio"
 * description="Interactive Live Split-Flap Departure & Status Studio with Zürich HB, Cloud Deploy, Hanoi-Saigon Express, and Exhibition presets plus live message composer and color chip painter."
 * dependencies=""
 * registryDependencies="forma-provider, split-flap-board, button, badge"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import {
  SplitFlapBoard,
  type SplitFlapTransition,
  type SplitFlapVariant,
} from "./split-flap-board";
import { Button } from "../components/button";
import { Badge } from "../components/badge";

interface StudioPreset {
  id: string;
  label: string;
  labelVi: string;
  header: string;
  lines: string[];
}

const PRESETS: StudioPreset[] = [
  {
    id: "zurich",
    label: "ZÜRICH HB TRANSIT",
    labelVi: "GA TÀU ZÜRICH HB",
    header: "SBB CFF FFS · DEPARTURES",
    lines: [
      "■ IC3  CHUR      14:07",
      "● IC8  BERN      14:12",
      "▲ TGV  PARIS     14:34",
      "◆ EC   MILANO    14:48",
      "  PLAT 04 · ON TIME   ",
    ],
  },
  {
    id: "deploy",
    label: "CLOUD DEPLOY OPS",
    labelVi: "TRẠNG THÁI DEPLOY",
    header: "FORMA CLOUD · PROD CLUSTER",
    lines: [
      "◆ API-EDGE   V2.4  OK ",
      "◆ REGISTRY   JSON  OK ",
      "▲ BUILD-CI   98%  RUN ",
      "● LATENCY    11MS P99 ",
      "  SHA 8F2A1C · GREEN  ",
    ],
  },
  {
    id: "vietnam",
    label: "HANOI–SAIGON RAIL",
    labelVi: "TÀU THỐNG NHẤT SE1",
    header: "VIETNAM RAILWAYS · EXPRESS",
    lines: [
      "■ SE1  SAIGON    19:30",
      "▲ SE3  DA NANG   20:15",
      "● LP5  HAI PHONG 21:00",
      "◆ GATE 02 · BOARDING  ",
      "  HA NOI -> TP.HCM    ",
    ],
  },
  {
    id: "exhibition",
    label: "KUNSTHALLE BASEL",
    labelVi: "TRIỂN LÃM BAUHAUS",
    header: "FORMA EXHIBITION · HALL A",
    lines: [
      "■ ▲ ● FORMA SYSTEM 01 ",
      "  SWISS + BAUHAUS     ",
      "  KINETIC TYPE LAB    ",
      "  OPEN 10:00 - 20:00  ",
      "  ADMISSION · FREE    ",
    ],
  },
];

export interface SplitFlapStudioProps {
  locale?: "en" | "vi";
  className?: string;
}

export function SplitFlapStudio({
  locale = "en",
  className,
}: SplitFlapStudioProps) {
  const [presetId, setPresetId] = React.useState<string>("zurich");
  const [transition, setTransition] =
    React.useState<SplitFlapTransition>("wave");
  const [variant, setVariant] = React.useState<SplitFlapVariant>("departure");
  const [lines, setLines] = React.useState<string[]>(PRESETS[0].lines);
  const [draft, setDraft] = React.useState<string>(PRESETS[0].lines.join("\n"));
  const activePreset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];

  const selectPreset = (preset: StudioPreset) => {
    setPresetId(preset.id);
    setLines(preset.lines);
    setDraft(preset.lines.join("\n"));
  };

  const applyDraft = () => {
    const next = draft.split("\n").slice(0, 5);
    while (next.length < 5) next.push("");
    setLines(next);
  };

  const appendChip = (chip: string) => {
    setDraft((prev) => `${chip} ${prev}`);
  };

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {PRESETS.map((preset) => (
            <Button
              key={preset.id}
              size="sm"
              variant={preset.id === presetId ? "primary" : "outline"}
              onClick={() => selectPreset(preset)}
            >
              {locale === "vi" ? preset.labelVi : preset.label}
            </Button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {(["departure", "solari"] as const).map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setVariant(v)}
              className={cn(
                "forma-mono cursor-pointer border px-2 py-1 text-[11px] font-bold uppercase",
                variant === v
                  ? "bg-[var(--forma-accent)] text-[var(--forma-accent-fg)] border-[var(--forma-border)]"
                  : "bg-[var(--forma-surface)] text-[var(--forma-muted)] border-[var(--forma-border-subtle)]",
              )}
            >
              {v}
            </button>
          ))}
          {(["wave", "classic", "cascade"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setTransition(mode)}
              className={cn(
                "forma-mono cursor-pointer border px-2 py-1 text-[11px] font-bold uppercase",
                transition === mode
                  ? "bg-[var(--forma-fg)] text-[var(--forma-bg)] border-[var(--forma-border)]"
                  : "bg-[var(--forma-surface)] text-[var(--forma-muted)] border-[var(--forma-border-subtle)]",
              )}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      <SplitFlapBoard
        lines={lines}
        columns={22}
        rows={5}
        transition={transition}
        variant={variant}
        rowAccents={["default", "default", "default", "default", "accent"]}
        showSoundToggle
        header={activePreset.header}
        footer={
          locale === "vi"
            ? "CHẾ ĐỘ CHUYỂN ĐỘNG: " + transition.toUpperCase()
            : "CHOREOGRAPHY: " + transition.toUpperCase()
        }
      />

      <div className="forma-frame grid grid-cols-1 lg:grid-cols-12 gap-4 p-4 bg-[var(--forma-surface)]">
        <div className="lg:col-span-8 flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="forma-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--forma-muted)]">
              {locale === "vi"
                ? "SOẠN BẢNG LẬT (5 DÒNG × 22 KÝ TỰ)"
                : "COMPOSE BOARD MESSAGE (5 ROWS × 22 COLS)"}
            </span>
            <Badge variant="outline">A-Z · 0-9 · ■ ▲ ● ◆</Badge>
          </div>
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            rows={5}
            aria-label="Split-flap message editor"
            className="forma-inset forma-mono w-full p-2.5 text-base sm:text-sm uppercase leading-relaxed"
          />
        </div>

        <div className="lg:col-span-4 flex flex-col justify-between gap-3">
          <div className="flex flex-col gap-2">
            <span className="forma-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--forma-muted)]">
              {locale === "vi" ? "CHÈN CHIP MÀU BAUHAUS" : "INSERT COLOR CHIPS"}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {[
                { glyph: "■", label: "RED", color: "#e1251b" },
                { glyph: "▲", label: "YEL", color: "#f2c200" },
                { glyph: "●", label: "BLU", color: "#1d4ed8" },
                { glyph: "◆", label: "GRN", color: "#10b981" },
                { glyph: "▪", label: "VER", color: "#ff4d00" },
              ].map((c) => (
                <button
                  key={c.glyph}
                  type="button"
                  onClick={() => appendChip(c.glyph)}
                  className="forma-interactive forma-mono inline-flex items-center gap-1.5 bg-[var(--forma-surface-alt)] px-2 py-1 text-[11px] font-bold"
                >
                  <span
                    className="inline-block h-2.5 w-2.5"
                    style={{ backgroundColor: c.color }}
                  />
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <Button variant="primary" onClick={applyDraft} shortcut="↵">
            {locale === "vi" ? "LẬT BẢNG NGAY" : "DISPATCH FLAP CYCLE"}
          </Button>
        </div>
      </div>
    </div>
  );
}
