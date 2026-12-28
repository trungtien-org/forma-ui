/**
 * @registry
 * name="carousel"
 * type="ui"
 * title="Carousel"
 * description="Exhibition poster slide deck with Swiss numeric index readout (01 / 04), keyboard navigation, and crisp progress bars."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";

export interface CarouselSlide {
  id: string;
  label?: string;
  content: React.ReactNode;
}

export interface CarouselProps extends React.HTMLAttributes<HTMLDivElement> {
  slides: CarouselSlide[];
  initialIndex?: number;
  loop?: boolean;
}

export function Carousel({
  slides,
  initialIndex = 0,
  loop = true,
  className,
  ...props
}: CarouselProps) {
  const { playSound } = useForma();
  const [index, setIndex] = React.useState(
    Math.min(Math.max(initialIndex, 0), Math.max(slides.length - 1, 0)),
  );

  const count = slides.length;
  if (count === 0) return null;

  const go = (next: number) => {
    playSound("keyClick");
    if (loop) {
      setIndex((next + count) % count);
    } else {
      setIndex(Math.min(Math.max(next, 0), count - 1));
    }
  };

  const current = slides[index] ?? slides[0];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          go(index - 1);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          go(index + 1);
        }
      }}
      className={cn(
        "forma-frame flex flex-col bg-[var(--forma-surface)] focus-visible:outline-2 focus-visible:outline-[var(--forma-accent)]",
        className,
      )}
      {...props}
    >
      <div className="flex items-center justify-between border-b border-[var(--forma-border)] bg-[var(--forma-surface-alt)] px-4 py-2">
        <span className="forma-mono forma-tabular text-xs font-bold uppercase tracking-[0.12em] text-[var(--forma-fg)]">
          {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
          {current.label ? ` · ${current.label}` : ""}
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-label="Previous slide"
            onClick={() => go(index - 1)}
            disabled={!loop && index === 0}
            className="forma-interactive forma-mono flex h-7 w-7 items-center justify-center bg-[var(--forma-surface)] text-xs font-bold disabled:opacity-40"
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Next slide"
            onClick={() => go(index + 1)}
            disabled={!loop && index === count - 1}
            className="forma-interactive forma-mono flex h-7 w-7 items-center justify-center bg-[var(--forma-surface)] text-xs font-bold disabled:opacity-40"
          >
            →
          </button>
        </div>
      </div>

      <div className="p-5 min-h-[140px] flex flex-col justify-center">
        {current.content}
      </div>

      <div className="grid gap-1 px-4 pb-3" style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}>
        {slides.map((slide, i) => (
          <button
            key={slide.id}
            type="button"
            aria-label={`Slide ${i + 1}`}
            aria-current={i === index ? "true" : undefined}
            onClick={() => go(i)}
            className={cn(
              "h-1.5 cursor-pointer transition-colors",
              i === index
                ? "bg-[var(--forma-accent)]"
                : "bg-[var(--forma-border-subtle)] hover:bg-[var(--forma-muted)]",
            )}
          />
        ))}
      </div>
    </div>
  );
}
