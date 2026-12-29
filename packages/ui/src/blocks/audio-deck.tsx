/**
 * @registry
 * name="audio-deck"
 * type="block"
 * title="AudioDeck"
 * description="Bauhaus geometric acoustic player and mechanical Web Audio waveform deck with track presets and animated equalizer columns."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";
import { playFormaSound } from "../lib/sound";
import type { FormaSoundEffect } from "../lib/types";

export interface AudioDeckTrack {
  id: string;
  code: string;
  title: string;
  bpm: string;
  cue: FormaSoundEffect;
}

export interface AudioDeckProps extends React.HTMLAttributes<HTMLDivElement> {
  tracks?: AudioDeckTrack[];
}

const DEFAULT_TRACKS: AudioDeckTrack[] = [
  { id: "t1", code: "TRK-01", title: "SOLARI FLAP PULSE", bpm: "118 BPM", cue: "flapClack" },
  { id: "t2", code: "TRK-02", title: "SBB CLOCK IMPULSE", bpm: "60 BPM", cue: "clockTick" },
  { id: "t3", code: "TRK-03", title: "DESSAU SYNTH KEY", bpm: "128 BPM", cue: "confirm" },
];

const BAR_HEIGHTS = [35, 72, 54, 90, 48, 82, 60, 96, 42, 76, 58, 84];

export function AudioDeck({
  tracks = DEFAULT_TRACKS,
  className,
  ...props
}: AudioDeckProps) {
  const { reducedMotion } = useForma();
  const [trackIdx, setTrackIdx] = React.useState(0);
  const [playing, setPlaying] = React.useState(false);
  const [tick, setTick] = React.useState(0);

  const track = tracks[trackIdx] ?? tracks[0];

  React.useEffect(() => {
    if (!playing || reducedMotion) return;
    const id = window.setInterval(() => {
      setTick((n) => n + 1);
    }, 180);
    return () => window.clearInterval(id);
  }, [playing, reducedMotion]);

  const togglePlay = () => {
    const next = !playing;
    setPlaying(next);
    if (next && track) {
      playFormaSound(track.cue, 0.35);
    }
  };

  return (
    <div
      className={cn("forma-frame flex flex-col gap-3 bg-[var(--forma-surface)] p-4", className)}
      {...props}
    >
      <div className="forma-mono flex items-center justify-between border-b border-[var(--forma-border)] pb-2 text-[11px]">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--forma-accent)]" />
          <span className="font-bold uppercase text-[var(--forma-fg)]">
            {track.code} · {track.title}
          </span>
        </div>
        <span className="text-[11px] font-bold text-[var(--forma-muted)]">
          {track.bpm}
        </span>
      </div>

      <div
        className="flex h-16 items-end gap-1.5 border border-[var(--forma-border)] bg-[var(--forma-bg)] p-2.5"
        aria-hidden="true"
      >
        {BAR_HEIGHTS.map((base, i) => {
          const h = playing
            ? 20 + ((base + tick * (i + 3) * 11) % 78)
            : Math.round(base * 0.45);
          return (
            <div
              key={i}
              className="flex-1 transition-[transform,opacity,background-color,color,border-color,box-shadow] duration-150"
              style={{
                height: `${h}%`,
                backgroundColor:
                  i % 4 === 0
                    ? "var(--forma-accent)"
                    : i % 4 === 2
                      ? "var(--forma-secondary)"
                      : "var(--forma-fg)",
              }}
            />
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() =>
              setTrackIdx((i) => (i - 1 + tracks.length) % tracks.length)
            }
            aria-label="Previous track"
            className="forma-interactive forma-mono bg-[var(--forma-surface-alt)] px-2.5 py-1.5 text-xs font-bold"
          >
            |◀
          </button>
          <button
            type="button"
            onClick={togglePlay}
            className="forma-interactive forma-mono bg-[var(--forma-accent)] px-4 py-1.5 text-xs font-bold uppercase text-[var(--forma-accent-fg)]"
          >
            {playing ? "■ STOP" : "▶ PLAY"}
          </button>
          <button
            type="button"
            onClick={() => setTrackIdx((i) => (i + 1) % tracks.length)}
            aria-label="Next track"
            className="forma-interactive forma-mono bg-[var(--forma-surface-alt)] px-2.5 py-1.5 text-xs font-bold"
          >
            ▶|
          </button>
        </div>

        <button
          type="button"
          onClick={() => playFormaSound(track.cue, 0.35)}
          className="forma-mono cursor-pointer border border-[var(--forma-border)] px-2.5 py-1 text-[11px] font-bold uppercase text-[var(--forma-fg)] hover:bg-[var(--forma-surface-alt)]"
        >
          CUE SFX ♫
        </button>
      </div>
    </div>
  );
}
