/**
 * @registry
 * name="control-center"
 * type="block"
 * title="ControlCenter"
 * description="Tactile Swiss control deck for live-switching graphic movements, Light/Dark polarity, 12-column grid overlay, density, and Web Audio acoustics."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";
import { FORMA_THEMES, type FormaDensity } from "../lib/types";

export interface ControlCenterProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
}

const DENSITIES: FormaDensity[] = ["compact", "balanced", "exhibition"];

export function ControlCenter({
  title = "SYSTEM CONTROL CENTER",
  className,
  ...props
}: ControlCenterProps) {
  const {
    theme,
    setTheme,
    mode,
    toggleMode,
    density,
    setDensity,
    gridOverlay,
    toggleGridOverlay,
    sound,
    toggleSound,
    playSound,
  } = useForma();

  return (
    <div
      className={cn("forma-frame flex flex-col gap-4 bg-[var(--forma-surface)] p-4", className)}
      {...props}
    >
      <div className="forma-mono flex items-center justify-between border-b border-[var(--forma-border)] pb-2 text-xs font-bold uppercase tracking-[0.12em]">
        <span>{title}</span>
        <span className="text-[var(--forma-accent)]">
          {theme.toUpperCase()} · {mode.toUpperCase()}
        </span>
      </div>

      <div className="flex flex-col gap-1.5">
        <span className="forma-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--forma-muted)]">
          01 · MOVEMENT
        </span>
        <div className="grid grid-cols-5 gap-1">
          {FORMA_THEMES.map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                playSound("keyClick");
                setTheme(id);
              }}
              className={cn(
                "forma-mono cursor-pointer border border-[var(--forma-border)] py-1.5 text-[11px] font-bold uppercase",
                theme === id
                  ? "bg-[var(--forma-accent)] text-[var(--forma-accent-fg)]"
                  : "bg-[var(--forma-surface-alt)] text-[var(--forma-fg)] hover:bg-[var(--forma-surface)]",
              )}
            >
              {id}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <span className="forma-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--forma-muted)]">
          02 · DENSITY RHYTHM
        </span>
        <div className="grid grid-cols-3 gap-1">
          {DENSITIES.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => {
                playSound("keyClick");
                setDensity(d);
              }}
              className={cn(
                "forma-mono cursor-pointer border border-[var(--forma-border)] py-1.5 text-[11px] font-bold uppercase",
                density === d
                  ? "bg-[var(--forma-fg)] text-[var(--forma-bg)]"
                  : "bg-[var(--forma-surface-alt)] text-[var(--forma-fg)]",
              )}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 border-t border-[var(--forma-border-subtle)] pt-3">
        <button
          type="button"
          onClick={() => {
            playSound("keyClick");
            toggleMode();
          }}
          className="forma-interactive forma-mono bg-[var(--forma-surface-alt)] px-2 py-2 text-[11px] font-bold uppercase"
        >
          MODE: {mode.toUpperCase()}
        </button>
        <button
          type="button"
          onClick={() => {
            playSound("keyClick");
            toggleGridOverlay();
          }}
          className={cn(
            "forma-interactive forma-mono px-2 py-2 text-[11px] font-bold uppercase",
            gridOverlay
              ? "bg-[var(--forma-accent)] text-[var(--forma-accent-fg)]"
              : "bg-[var(--forma-surface-alt)] text-[var(--forma-fg)]",
          )}
        >
          GRID: {gridOverlay ? "ON" : "OFF"}
        </button>
        <button
          type="button"
          onClick={() => {
            toggleSound();
          }}
          className={cn(
            "forma-interactive forma-mono px-2 py-2 text-[11px] font-bold uppercase",
            sound
              ? "bg-[var(--forma-fg)] text-[var(--forma-bg)]"
              : "bg-[var(--forma-surface-alt)] text-[var(--forma-fg)]",
          )}
        >
          SFX: {sound ? "ON" : "OFF"}
        </button>
      </div>
    </div>
  );
}
