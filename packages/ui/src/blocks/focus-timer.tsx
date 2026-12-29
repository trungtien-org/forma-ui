/**
 * @registry
 * name="focus-timer"
 * type="block"
 * title="FocusTimer"
 * description="Swiss precision Pomodoro chronometer pairing a geometric SVG progress ring, tabular MM:SS readout, and preset sprint controls."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";

export interface FocusTimerProps extends React.HTMLAttributes<HTMLDivElement> {
  initialMinutes?: number;
}

const PRESETS = [
  { label: "FOCUS 25M", mins: 25 },
  { label: "SPRINT 15M", mins: 15 },
  { label: "BREAK 05M", mins: 5 },
];

export function FocusTimer({
  initialMinutes = 25,
  className,
  ...props
}: FocusTimerProps) {
  const { playSound } = useForma();
  const [totalSec, setTotalSec] = React.useState(initialMinutes * 60);
  const [remainingSec, setRemainingSec] = React.useState(initialMinutes * 60);
  const [running, setRunning] = React.useState(false);

  React.useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setRemainingSec((s) => {
        if (s <= 1) {
          setRunning(false);
          playSound("confirm");
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, playSound]);

  const mins = Math.floor(remainingSec / 60);
  const secs = remainingSec % 60;
  const pct = totalSec > 0 ? remainingSec / totalSec : 0;
  const R = 52;
  const C = 2 * Math.PI * R;

  const selectPreset = (m: number) => {
    playSound("keyClick");
    setRunning(false);
    setTotalSec(m * 60);
    setRemainingSec(m * 60);
  };

  return (
    <div
      className={cn(
        "forma-frame flex flex-col items-center gap-4 bg-[var(--forma-surface)] p-4",
        className,
      )}
      {...props}
    >
      <div className="flex w-full items-center justify-between border-b border-[var(--forma-border)] pb-2 forma-mono text-[11px] font-bold uppercase tracking-[0.12em]">
        <span>CHRONOMETER · FOCUS</span>
        <span className={running ? "text-[var(--forma-accent)]" : "text-[var(--forma-muted)]"}>
          {running ? "● RUNNING" : "■ STANDBY"}
        </span>
      </div>

      <div className="relative flex items-center justify-center">
        <svg width="132" height="132" viewBox="0 0 132 132" aria-hidden="true">
          <circle
            cx="66"
            cy="66"
            r={R}
            fill="none"
            stroke="var(--forma-border-subtle)"
            strokeWidth="6"
          />
          <circle
            cx="66"
            cy="66"
            r={R}
            fill="none"
            stroke="var(--forma-accent)"
            strokeWidth="6"
            strokeDasharray={C}
            strokeDashoffset={C * (1 - pct)}
            transform="rotate(-90 66 66)"
          />
        </svg>
        <div className="forma-mono forma-tabular absolute flex flex-col items-center">
          <span className="text-2xl font-bold tracking-tight text-[var(--forma-fg)]">
            {String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
          </span>
          <span className="text-[11px] font-bold uppercase text-[var(--forma-muted)]">
            {Math.round(pct * 100)}% LEFT
          </span>
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-1.5">
        {PRESETS.map((p) => (
          <button
            key={p.mins}
            type="button"
            onClick={() => selectPreset(p.mins)}
            className={cn(
              "forma-mono cursor-pointer border border-[var(--forma-border)] px-2 py-1 text-[11px] font-bold uppercase",
              totalSec === p.mins * 60
                ? "bg-[var(--forma-fg)] text-[var(--forma-bg)]"
                : "bg-[var(--forma-surface-alt)] text-[var(--forma-fg)]",
            )}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="flex w-full gap-2">
        <button
          type="button"
          onClick={() => {
            playSound("keyClick");
            setRunning((r) => !r);
          }}
          className="forma-interactive forma-mono flex-1 bg-[var(--forma-accent)] py-2 text-xs font-bold uppercase text-[var(--forma-accent-fg)]"
        >
          {running ? "PAUSE" : "START"}
        </button>
        <button
          type="button"
          onClick={() => {
            playSound("keyClick");
            setRunning(false);
            setRemainingSec(totalSec);
          }}
          className="forma-interactive forma-mono bg-[var(--forma-surface-alt)] px-4 py-2 text-xs font-bold uppercase text-[var(--forma-fg)]"
        >
          RESET
        </button>
      </div>
    </div>
  );
}
