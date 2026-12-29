/**
 * @registry
 * name="split-flap-board"
 * type="block"
 * title="SplitFlapBoard"
 * description="Authentic Solari di Udine / Vestaboard mechanical split-flap display with 3D top/bottom hinged character flips, color chips, wave/classic choreography, movement-aware chassis tokens, and Web Audio clack acoustics."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";

export const SPLIT_FLAP_CHARSET =
  " ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-:/.,+!?@#%*()";

export const SPLIT_FLAP_CHIPS: Record<string, { bg: string; label: string }> = {
  "■": { bg: "#e1251b", label: "Red chip" },
  "▲": { bg: "#f2c200", label: "Yellow chip" },
  "●": { bg: "#1d4ed8", label: "Blue chip" },
  "◆": { bg: "#10b981", label: "Green chip" },
  "▪": { bg: "#ff4d00", label: "Vermilion chip" },
  "□": { bg: "#f4f3ef", label: "White chip" },
};

export type SplitFlapTransition = "classic" | "wave" | "cascade";
export type SplitFlapRowAccent = "default" | "accent" | "warning" | "success";
export type SplitFlapVariant = "solari" | "departure";

export interface SplitFlapBoardProps {
  lines: string[];
  columns?: number;
  rows?: number;
  transition?: SplitFlapTransition;
  variant?: SplitFlapVariant;
  rowAccents?: SplitFlapRowAccent[];
  size?: "sm" | "md" | "lg";
  sound?: boolean;
  showSoundToggle?: boolean;
  header?: string;
  footer?: string;
  className?: string;
}

function normalizeChar(ch: string): string {
  if (!ch) return " ";
  if (SPLIT_FLAP_CHIPS[ch]) return ch;
  return ch.toUpperCase();
}

interface FlapCellProps {
  target: string;
  delayMs: number;
  size: "sm" | "md" | "lg";
  rowAccent: SplitFlapRowAccent;
  reducedMotion: boolean;
  onFlipSound: () => void;
}

const ROW_ACCENT_COLOR: Record<SplitFlapRowAccent, string> = {
  default: "text-[var(--forma-flap-fg)]",
  accent: "text-[var(--forma-flap-accent)]",
  warning: "text-[var(--forma-warning)]",
  success: "text-[var(--forma-success)]",
};

const FlapCell = React.memo(function FlapCell({
  target,
  delayMs,
  size,
  rowAccent,
  reducedMotion,
  onFlipSound,
}: FlapCellProps) {
  const normalizedTarget = normalizeChar(target);
  const [displayed, setDisplayed] = React.useState(normalizedTarget);
  const [prevChar, setPrevChar] = React.useState(normalizedTarget);
  const [flipKey, setFlipKey] = React.useState(0);
  const currentRef = React.useRef(normalizedTarget);

  React.useEffect(() => {
    if (currentRef.current === normalizedTarget) return;

    if (reducedMotion) {
      currentRef.current = normalizedTarget;
      setPrevChar(normalizedTarget);
      setDisplayed(normalizedTarget);
      return;
    }

    let cancelled = false;
    const timers: number[] = [];

    const steps: string[] = [];
    const targetIdx = SPLIT_FLAP_CHARSET.indexOf(normalizedTarget);
    const startIdx = Math.max(0, SPLIT_FLAP_CHARSET.indexOf(currentRef.current));
    const intermediateCount = normalizedTarget === " " ? 2 : 4;

    for (let s = 1; s < intermediateCount; s++) {
      const idx =
        targetIdx >= 0
          ? (startIdx + s * 5) % SPLIT_FLAP_CHARSET.length
          : (startIdx + s * 7) % SPLIT_FLAP_CHARSET.length;
      steps.push(SPLIT_FLAP_CHARSET[idx]);
    }
    steps.push(normalizedTarget);

    steps.forEach((charStep, idx) => {
      const t = window.setTimeout(() => {
        if (cancelled) return;
        setPrevChar(currentRef.current);
        currentRef.current = charStep;
        setDisplayed(charStep);
        setFlipKey((k) => k + 1);
        if (idx === 0 || idx === steps.length - 1) {
          onFlipSound();
        }
      }, delayMs + idx * 78);
      timers.push(t);
    });

    return () => {
      cancelled = true;
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [normalizedTarget, delayMs, reducedMotion, onFlipSound]);

  const chip = SPLIT_FLAP_CHIPS[displayed];
  const dims =
    size === "sm"
      ? "h-7 flex-1 min-w-0 max-w-6 text-xs sm:h-9 sm:max-w-6 sm:text-base"
      : size === "lg"
        ? "h-10 flex-1 min-w-0 max-w-10 text-base sm:h-14 sm:max-w-10 sm:text-2xl"
        : "h-8 flex-1 min-w-0 max-w-7 text-sm sm:h-11 sm:max-w-7 sm:text-lg";

  return (
    <div
      className={cn(
        "relative select-none overflow-hidden border border-[var(--forma-flap-cell-border)] bg-[var(--forma-flap-cell-bg)] font-bold forma-mono flex items-center justify-center",
        ROW_ACCENT_COLOR[rowAccent],
        dims,
      )}
      style={{ perspective: "320px" }}
      aria-label={chip ? chip.label : displayed === " " ? "blank" : displayed}
    >
      {/* Machined upper & lower half-tile depth panels (KODRANKA / Solari spec) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-[var(--forma-flap-cell-top)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-[var(--forma-flap-cell-bottom)]"
      />

      {chip ? (
        <div
          className="relative z-10 h-[72%] w-[72%]"
          style={{ backgroundColor: chip.bg }}
        />
      ) : (
        <>
          <span className="relative z-10 leading-none tracking-tight">
            {displayed}
          </span>

          {flipKey > 0 && !reducedMotion ? (
            <React.Fragment key={flipKey}>
              <div
                aria-hidden="true"
                className="forma-flap-top-anim pointer-events-none absolute inset-x-0 top-0 z-20 h-1/2 overflow-hidden bg-[var(--forma-flap-cell-top)] flex items-end justify-center border-b border-black/80"
              >
                <span className="translate-y-[50%] leading-none">{prevChar}</span>
              </div>
              <div
                aria-hidden="true"
                className="forma-flap-bottom-anim pointer-events-none absolute inset-x-0 bottom-0 z-20 h-1/2 overflow-hidden bg-[var(--forma-flap-cell-bottom)] flex items-start justify-center"
              >
                <span className="-translate-y-[50%] leading-none">{displayed}</span>
              </div>
            </React.Fragment>
          ) : null}
        </>
      )}

      {/* Center physical hinge split line + subtle drop shadow + rivets */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 z-30 h-[2px] -translate-y-1/2 bg-black/85"
        style={{ boxShadow: "0 1px 0 var(--forma-flap-hinge-shadow)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-1/2 z-30 h-2 w-[2px] -translate-y-1/2 bg-[var(--forma-flap-rivet)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 z-30 h-2 w-[2px] -translate-y-1/2 bg-[var(--forma-flap-rivet)]"
      />
    </div>
  );
});

export function SplitFlapBoard({
  lines,
  columns = 20,
  rows,
  transition = "wave",
  variant = "solari",
  rowAccents,
  size = "md",
  sound = true,
  showSoundToggle = false,
  header,
  footer,
  className,
}: SplitFlapBoardProps) {
  const { reducedMotion, sound: globalSound, toggleSound, playSound } = useForma();
  const lastSoundRef = React.useRef(0);

  const handleFlipSound = React.useCallback(() => {
    if (!sound) return;
    const now = Date.now();
    if (now - lastSoundRef.current > 42) {
      lastSoundRef.current = now;
      playSound("flapClack", 0.22);
    }
  }, [sound, playSound]);

  const rowCount = rows ?? Math.max(1, lines.length);
  const paddedRows = Array.from({ length: rowCount }, (_, r) => {
    const raw = lines[r] ?? "";
    const chars = Array.from(raw);
    return Array.from({ length: columns }, (_, c) => chars[c] ?? " ");
  });

  const getDelay = (rowIdx: number, colIdx: number): number => {
    if (transition === "classic") return rowIdx * 24;
    if (transition === "cascade") return rowIdx * 95 + colIdx * 28;
    return colIdx * 24 + rowIdx * 32;
  };

  const isDeparture = variant === "departure";

  return (
    <div
      data-forma-flap-variant={variant}
      className={cn(
        "forma-frame forma-splitflap-chassis p-3 sm:p-4 overflow-x-auto",
        className,
      )}
    >
      {header ? (
        <div
          className={cn(
            "mb-3 flex flex-wrap items-center justify-between gap-2",
            isDeparture
              ? "bg-[var(--forma-flap-banner-bg)] text-[var(--forma-flap-banner-fg)] px-2.5 py-1.5 border border-[var(--forma-flap-cell-border)]"
              : "border-b border-[var(--forma-flap-cell-border)] pb-2",
          )}
        >
          <span
            className={cn(
              "forma-mono text-[11px] font-bold uppercase tracking-[0.12em]",
              isDeparture ? "text-current" : "text-[var(--forma-flap-muted)]",
            )}
          >
            {header}
          </span>
          <div className="flex items-center gap-2">
            <span
              className={cn(
                "forma-mono text-[11px] font-bold uppercase tracking-[0.1em]",
                isDeparture ? "text-current opacity-85" : "text-[var(--forma-flap-accent)]",
              )}
            >
              SOLARI · {rowCount}×{columns}
            </span>
            {showSoundToggle ? (
              <button
                type="button"
                onClick={toggleSound}
                aria-pressed={globalSound}
                aria-label={globalSound ? "Mute split-flap mechanical sound" : "Enable split-flap mechanical sound"}
                className={cn(
                  "forma-mono cursor-pointer border px-1.5 py-0.5 text-[11px] font-bold uppercase leading-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--forma-focus-ring)]",
                  isDeparture
                    ? "border-current/40 bg-black/15 text-current hover:bg-black/25"
                    : "border-[var(--forma-flap-cell-border)] bg-[var(--forma-flap-cell-bg)] text-[var(--forma-flap-fg)] hover:border-[var(--forma-flap-accent)]",
                )}
              >
                {globalSound ? "SFX:ON" : "SFX:OFF"}
              </button>
            ) : null}
          </div>
        </div>
      ) : null}

      <div className="flex flex-col gap-1.5 w-full">
        {paddedRows.map((rowChars, rIdx) => {
          const rowAccent = rowAccents?.[rIdx] ?? "default";
          return (
            <div key={rIdx} className="flex items-center gap-[2px] sm:gap-1 w-full">
              {rowChars.map((ch, cIdx) => (
                <FlapCell
                  key={`${rIdx}-${cIdx}`}
                  target={ch}
                  delayMs={getDelay(rIdx, cIdx)}
                  size={size}
                  rowAccent={rowAccent}
                  reducedMotion={reducedMotion}
                  onFlipSound={handleFlipSound}
                />
              ))}
            </div>
          );
        })}
      </div>

      {footer ? (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--forma-flap-cell-border)] pt-2 forma-mono text-[11px] uppercase tracking-[0.08em] text-[var(--forma-flap-muted)]">
          <span>{footer}</span>
          <span>MECH · ZERO-HOLD</span>
        </div>
      ) : null}
    </div>
  );
}
