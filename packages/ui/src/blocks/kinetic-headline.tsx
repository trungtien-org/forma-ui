/**
 * @registry
 * name="kinetic-headline"
 * type="block"
 * title="KineticHeadline"
 * description="Interactive kinetic display typography preserving Vietnamese stacked diacritics via word-level motion choreography (wave, shear, track-expand, split-invert)."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";

export type KineticEffect =
  | "wave"
  | "shear"
  | "track-expand"
  | "split-invert"
  | "mechanical";

export interface KineticHeadlineProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "div";
  effect?: KineticEffect;
  eyebrow?: string;
  indexTag?: string;
  accentWordIndex?: number;
  className?: string;
}

export function KineticHeadline({
  text,
  as: Tag = "h1",
  effect = "shear",
  eyebrow,
  indexTag,
  accentWordIndex,
  className,
}: KineticHeadlineProps) {
  const { reducedMotion } = useForma();
  const [hoveredIdx, setHoveredIdx] = React.useState<number | null>(null);
  // Word-level segmentation keeps Vietnamese stacked diacritics intact at every size
  const words = React.useMemo(() => text.trim().split(/\s+/), [text]);

  const handleWordEnter = (idx: number) => {
    if (
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      return;
    }
    setHoveredIdx(idx);
  };

  return (
    <div className="flex flex-col gap-2">
      {eyebrow || indexTag ? (
        <div className="flex flex-wrap items-center gap-2">
          {indexTag ? (
            <span className="forma-mono border border-[var(--forma-border)] bg-[var(--forma-fg)] px-1.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--forma-bg)]">
              {indexTag}
            </span>
          ) : null}
          {eyebrow ? (
            <span className="forma-mono text-xs font-bold uppercase tracking-[0.16em] text-[var(--forma-accent)]">
              {eyebrow}
            </span>
          ) : null}
        </div>
      ) : null}
      <Tag
        className={cn(
          "forma-display flex flex-wrap items-baseline gap-x-[0.28em] gap-y-1 text-4xl sm:text-6xl font-bold tracking-[-0.03em] leading-[var(--forma-display-leading)] text-[var(--forma-fg)]",
          className,
        )}
      >
        {words.map((word, idx) => {
          const isHovered = hoveredIdx === idx;
          const isAccent = accentWordIndex === idx;

          let motionStyle: React.CSSProperties = {};
          if (!reducedMotion && isHovered) {
            if (effect === "wave") {
              motionStyle = { transform: "translateY(-6px)" };
            } else if (effect === "shear") {
              motionStyle = { transform: "skewX(-10deg) translateX(3px)" };
            } else if (effect === "track-expand") {
              motionStyle = { transform: "scaleX(1.06)" };
            } else if (effect === "split-invert") {
              motionStyle = {
                backgroundColor: "var(--forma-fg)",
                color: "var(--forma-bg)",
                boxShadow: "0 0 0 0.12em var(--forma-fg)",
              };
            } else if (effect === "mechanical") {
              motionStyle = {
                transform: "translateY(-4px)",
                boxShadow: "inset 0 -4px 0 0 var(--forma-accent)",
              };
            }
          }

          return (
            <span
              key={`${word}-${idx}`}
              onMouseEnter={() => handleWordEnter(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className={cn(
                "inline-block cursor-default transition-[transform,opacity,background-color,color,border-color,box-shadow] duration-[var(--forma-dur-base)] ease-[var(--forma-ease-out)]",
                isAccent && "forma-kinetic-accent text-[var(--forma-accent)]",
              )}
              style={motionStyle}
            >
              {word}
            </span>
          );
        })}
      </Tag>
    </div>
  );
}
