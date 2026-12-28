/**
 * @registry
 * name="split-flap-board"
 * type="block"
 * title="SplitFlapBoard"
 * description="Authentic Solari di Udine / Vestaboard mechanical split-flap display with 3D top/bottom hinged character flips, color chips, wave/classic choreography, and Web Audio clack acoustics."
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

export interface SplitFlapBoardProps {
  lines: string[];
  columns?: number;
  rows?: number;
  transition?: SplitFlapTransition;
  size?: "sm" | "md" | "lg";
  sound?: boolean;
  header?: string;
  footer?: string;
  className?: string;
}

function normalizeChar(ch: string): string {
  if (!ch) return " ";
  if (SPLIT_FLAP_CHIPS[ch]) return ch;
  const upper = ch.toUpperCase();
  return upper;
}

interface FlapCellProps {
  target: string;
  delayMs: number;
  size: "sm" | "md" | "lg";
  reducedMotion: boolean;
  onFlipSound: () => void;
}

const FlapCell = React.memo(function FlapCell({
  target,
  delayMs,
  size,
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

    // Build realistic short mechanical drum step sequence (3-6 intermediate flaps)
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
      ? "h-8 w-5 text-sm sm:h-9 sm:w-6 sm:text-base"
      : size === "lg"
        ? "h-12 w-8 text-xl sm:h-14 sm:w-10 sm:text-2xl"
        : "h-10 w-6 text-base sm:h-11 sm:w-7 sm:text-lg";

  return (
    <div
      className={cn(
        "relative select-none overflow-hidden border border-[#2a2d34] bg-[#121418] text-[#f5f4ef] font-bold forma-mono flex items-center justify-center shrink-0",
        dims,
      )}
      style={{ perspective: "260px" }}
      aria-label={chip ? chip.label : displayed === " " ? "blank" : displayed}
    >
      {chip ? (
        <div
          className="h-[72%] w-[72%]"
          style={{ backgroundColor: chip.bg }}
        />
      ) : (
        <>
          {/* Static full character */}
          <span className="leading-none tracking-tight">{displayed}</span>

          {/* Animated hinged flap halves when flipping */}
          {flipKey > 0 && !reducedMotion ? (
            <React.Fragment key={flipKey}>
              <div
                aria-hidden="true"
                className="forma-flap-top-anim pointer-events-none absolute inset-x-0 top-0 h-1/2 overflow-hidden bg-[#181b21] flex items-end justify-center border-b border-black/80"
              >
                <span className="translate-y-[50%] leading-none">{prevChar}</span>
              </div>
              <div
                aria-hidden="true"
                className="forma-flap-bottom-anim pointer-events-none absolute inset-x-0 bottom-0 h-1/2 overflow-hidden bg-[#0e1014] flex items-start justify-center"
              >
                <span className="-translate-y-[50%] leading-none">{displayed}</span>
              </div>
            </React.Fragment>
          ) : null}
        </>
      )}

      {/* Center physical hinge split line + rivets */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 h-[1.5px] -translate-y-1/2 bg-black/85"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-1/2 h-1.5 w-[2px] -translate-y-1/2 bg-[#3d424d]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 h-1.5 w-[2px] -translate-y-1/2 bg-[#3d424d]"
      />
    </div>
  );
});

export function SplitFlapBoard({
  lines,
  columns = 20,
  rows,
  transition = "wave",
  size = "md",
  sound = true,
  header,
  footer,
  className,
}: SplitFlapBoardProps) {
  const { reducedMotion, playSound } = useForma();
  const lastSoundRef = React.useRef(0);

  const handleFlipSound = React.useCallback(() => {
    if (!sound) return;
    const now = Date.now();
    // Rate-limit overlapping clacks so cascades sound crisp and mechanical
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

  return (
    <div
      className={cn(
        "forma-frame p-3 sm:p-4 overflow-x-auto",
        className,
      )}
      style={{
        backgroundColor: "#0a0b0d",
        color: "#f5f4ef",
        borderColor: "#262930",
      }}
    >
      {header ? (
        <div className="mb-3 flex items-center justify-between border-b border-[#252830] pb-2">
          <span className="forma-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#a3a8b5]">
            {header}
          </span>
          <span className="forma-mono text-[10px] uppercase tracking-[0.12em] text-[#f2c200]">
            SOLARI · {rowCount}×{columns}
          </span>
        </div>
      ) : null}

      <div className="inline-flex flex-col gap-1.5 min-w-max">
        {paddedRows.map((rowChars, rIdx) => (
          <div key={rIdx} className="flex items-center gap-[3px]">
            {rowChars.map((ch, cIdx) => (
              <FlapCell
                key={`${rIdx}-${cIdx}`}
                target={ch}
                delayMs={getDelay(rIdx, cIdx)}
                size={size}
                reducedMotion={reducedMotion}
                onFlipSound={handleFlipSound}
              />
            ))}
          </div>
        ))}
      </div>

      {footer ? (
        <div className="mt-3 flex items-center justify-between border-t border-[#252830] pt-2 forma-mono text-[10px] uppercase tracking-[0.1em] text-[#848a98]">
          <span>{footer}</span>
          <span>MECH · ZERO-HOLD</span>
        </div>
      ) : null}
    </div>
  );
}
