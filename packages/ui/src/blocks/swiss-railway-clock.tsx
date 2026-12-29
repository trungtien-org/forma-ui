/**
 * @registry
 * name="swiss-railway-clock"
 * type="block"
 * title="SwissRailwayClock"
 * description="Authentic Hans Hilfiker (1944/1953) SBB Swiss Federal Railways station clock with 58.5-second sweep, 1.5-second pause at 12:00, and synchronous minute-hand impulse jump."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";

export interface SwissRailwayClockProps {
  size?: number;
  station?: string;
  /** Real-time = 1; set e.g. 6 to visually demonstrate the 58.5s sweep + 1.5s SBB hold faster */
  speed?: number;
  showTelemetry?: boolean;
  /** Optional fixed Date for deterministic SSR or snapshots */
  fixedDate?: Date;
  className?: string;
}

const SWEEP_SECONDS = 58.5;

export function SwissRailwayClock({
  size = 196,
  station = "ZÜRICH HB",
  speed = 1,
  showTelemetry = true,
  fixedDate,
  className,
}: SwissRailwayClockProps) {
  const { reducedMotion, playSound } = useForma();
  const startRef = React.useRef<number>(Date.now());
  const baseDateRef = React.useRef<number>(fixedDate ? fixedDate.getTime() : Date.now());
  const lastMinuteRef = React.useRef<number>(-1);

  const [nowMs, setNowMs] = React.useState<number>(() =>
    fixedDate ? fixedDate.getTime() : Date.now(),
  );

  React.useEffect(() => {
    if (fixedDate) {
      setNowMs(fixedDate.getTime());
      return;
    }
    startRef.current = Date.now();
    baseDateRef.current = Date.now();

    let rafId = 0;
    const tick = () => {
      const elapsed = (Date.now() - startRef.current) * speed;
      const simulated = baseDateRef.current + elapsed;
      setNowMs(simulated);

      const minute = Math.floor(simulated / 60000);
      if (lastMinuteRef.current !== -1 && minute !== lastMinuteRef.current) {
        playSound("clockTick", 0.18);
      }
      lastMinuteRef.current = minute;

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    if (reducedMotion) {
      const id = window.setInterval(tick, 1000);
      return () => window.clearInterval(id);
    }

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [fixedDate, speed, reducedMotion, playSound]);

  const date = new Date(nowMs);
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const secondsFloat = date.getSeconds() + date.getMilliseconds() / 1000;

  // Authentic SBB mechanics: sweep 360deg in 58.5s, pause at 0deg for 1.5s until exact minute jump
  const isHolding = secondsFloat >= SWEEP_SECONDS;
  const secondAngle = isHolding ? 0 : (secondsFloat / SWEEP_SECONDS) * 360;
  // Minute hand jumps crisply on the exact minute (discrete step)
  const minuteAngle = minutes * 6;
  const hourAngle = ((hours % 12) + minutes / 60) * 30;

  const hh = String(hours).padStart(2, "0");
  const mm = String(minutes).padStart(2, "0");
  const ss = String(Math.floor(secondsFloat)).padStart(2, "0");

  return (
    <div
      className={cn(
        "forma-frame inline-flex flex-col items-center gap-3 p-4 bg-[var(--forma-surface)]",
        className,
      )}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 200 200"
        role="img"
        aria-label={`Swiss Railway Clock ${hh}:${mm}:${ss}`}
        className="block shrink-0"
      >
        {/* Outer architectural bezel */}
        <circle
          cx="100"
          cy="100"
          r="96"
          fill="#ffffff"
          stroke="#111111"
          strokeWidth="5"
        />

        {/* 60 minute & 12 bold hour bars (Hans Hilfiker numeral-free proportions) */}
        {Array.from({ length: 60 }).map((_, idx) => {
          const isHour = idx % 5 === 0;
          const angle = idx * 6;
          return (
            <rect
              key={idx}
              x={isHour ? 96.4 : 98.5}
              y={10}
              width={isHour ? 7.2 : 3}
              height={isHour ? 24 : 9}
              fill="#111111"
              transform={`rotate(${angle} 100 100)`}
            />
          );
        })}

        {/* Station & SBB specification mark */}
        <text
          x="100"
          y="64"
          textAnchor="middle"
          fill="#111111"
          fontSize="8.5"
          fontWeight="700"
          letterSpacing="1.8"
          fontFamily="var(--forma-font-mono)"
        >
          {station}
        </text>

        {/* Hour hand — tapering geometric bar */}
        <g transform={`rotate(${hourAngle} 100 100)`}>
          <polygon points="94.5,122 105.5,122 104,44 96,44" fill="#111111" />
        </g>

        {/* Minute hand — longer blunt tapering bar, jumps synchronously on minute impulse */}
        <g transform={`rotate(${minuteAngle} 100 100)`}>
          <polygon points="95.5,126 104.5,126 103,20 97,20" fill="#111111" />
        </g>

        {/* Iconic red conductor-baton second hand (Abfahrschale) */}
        <g transform={`rotate(${secondAngle} 100 100)`}>
          <rect x="98.3" y="34" width="3.4" height="96" fill="#e1251b" />
          <circle cx="100" cy="36" r="9.5" fill="#e1251b" />
          <circle cx="100" cy="100" r="4.5" fill="#e1251b" />
          <circle cx="100" cy="100" r="1.8" fill="#111111" />
        </g>
      </svg>

      {showTelemetry ? (
        <div className="w-full border-t border-[var(--forma-border-subtle)] pt-2.5 flex items-center justify-between gap-3 forma-mono text-[11px]">
          <span className="font-bold text-[var(--forma-fg)]">
            {hh}:{mm}:{ss}
          </span>
          <span
            className={cn(
              "px-1.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.08em]",
              isHolding
                ? "bg-[var(--forma-accent)] text-[var(--forma-accent-fg)]"
                : "bg-[var(--forma-surface-alt)] text-[var(--forma-muted)]",
            )}
          >
            {isHolding ? "HOLD 1.5s · PULSE" : "SWEEP 58.5s"}
          </span>
        </div>
      ) : null}
    </div>
  );
}
