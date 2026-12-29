/**
 * @registry
 * name="palette-picker"
 * type="block"
 * title="PalettePicker"
 * description="Curated architectural swatch selector spanning Swiss Signal, Kandinsky Triad, Neo-Brutal High-Contrast, TUI Amber, and Kunsthalle Vermilion."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";

export interface ArchitecturalPalette {
  id: string;
  name: string;
  origin: string;
  swatches: [string, string, string, string];
}

export interface PalettePickerProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  palettes?: ArchitecturalPalette[];
  onSelectPalette?: (palette: ArchitecturalPalette) => void;
}

const DEFAULT_PALETTES: ArchitecturalPalette[] = [
  { id: "swiss", name: "Swiss Signal", origin: "Zürich 1958", swatches: ["#F6F5F2", "#111111", "#E1251B", "#D4D1C7"] },
  { id: "bauhaus", name: "Kandinsky Triad", origin: "Dessau 1925", swatches: ["#F5EFE0", "#D62828", "#1D4ED8", "#F2C200"] },
  { id: "brutal", name: "Raw Brutal", origin: "Neo-Brutal", swatches: ["#FFFDF5", "#000000", "#FFDE00", "#FF3B9A"] },
  { id: "tui", name: "Bloomberg TUI", origin: "Terminal", swatches: ["#080B0E", "#E2E8F0", "#F59E0B", "#10B981"] },
  { id: "poster", name: "Kunsthalle", origin: "Exhibition", swatches: ["#FBFBF6", "#09090B", "#FF4D00", "#0038FF"] },
];

export function PalettePicker({
  palettes = DEFAULT_PALETTES,
  onSelectPalette,
  className,
  ...props
}: PalettePickerProps) {
  const { playSound } = useForma();
  const [selectedId, setSelectedId] = React.useState(palettes[0]?.id ?? "swiss");
  const active = palettes.find((p) => p.id === selectedId) ?? palettes[0];

  return (
    <div
      className={cn("forma-frame flex flex-col gap-3 bg-[var(--forma-surface)] p-4", className)}
      {...props}
    >
      <div className="forma-mono flex items-center justify-between border-b border-[var(--forma-border)] pb-2 text-xs font-bold uppercase tracking-[0.1em]">
        <span>ARCHITECTURAL PALETTES</span>
        <span className="text-[var(--forma-accent)]">{active?.name}</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {palettes.map((pal) => {
          const isAct = pal.id === selectedId;
          return (
            <button
              key={pal.id}
              type="button"
              onClick={() => {
                playSound("keyClick");
                setSelectedId(pal.id);
                onSelectPalette?.(pal);
              }}
              className={cn(
                "forma-interactive flex items-center justify-between gap-2 px-3 py-2 text-left",
                isAct
                  ? "bg-[var(--forma-fg)] text-[var(--forma-bg)]"
                  : "bg-[var(--forma-surface-alt)] text-[var(--forma-fg)]",
              )}
            >
              <div>
                <div className="forma-mono text-xs font-bold uppercase">
                  {pal.name}
                </div>
                <div className="forma-mono text-[11px] opacity-75">{pal.origin}</div>
              </div>
              <div className="flex border border-black/30">
                {pal.swatches.map((hex) => (
                  <span
                    key={hex}
                    className="h-5 w-4"
                    style={{ backgroundColor: hex }}
                    title={hex}
                  />
                ))}
              </div>
            </button>
          );
        })}
      </div>

      {active ? (
        <div className="forma-mono grid grid-cols-4 gap-1.5 border-t border-[var(--forma-border-subtle)] pt-3">
          {active.swatches.map((hex) => (
            <div
              key={hex}
              className="flex flex-col border border-[var(--forma-border)]"
            >
              <span className="h-7 w-full" style={{ backgroundColor: hex }} />
              <span className="bg-[var(--forma-surface-alt)] px-1.5 py-1 text-center text-[11px] font-bold">
                {hex}
              </span>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
