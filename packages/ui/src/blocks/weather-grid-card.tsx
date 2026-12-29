/**
 * @registry
 * name="weather-grid-card"
 * type="block"
 * title="WeatherGridCard"
 * description="Swiss meteorological telemetry card featuring an SVG wind vector compass, barometric pressure, hourly strip, and °C/°F unit switcher."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";

export interface WeatherGridCardProps
  extends React.HTMLAttributes<HTMLDivElement> {
  station?: string;
  tempC?: number;
  condition?: string;
  windKmh?: number;
  windDeg?: number;
  pressureHpa?: number;
  humidityPct?: number;
}

const HOURLY_C = [
  { hr: "12:00", c: 14 },
  { hr: "15:00", c: 16 },
  { hr: "18:00", c: 13 },
  { hr: "21:00", c: 9 },
];

export function WeatherGridCard({
  station = "ZÜRICH · FLUNTERN 556M",
  tempC = 14,
  condition = "CLEAR ALPINE",
  windKmh = 18,
  windDeg = 225,
  pressureHpa = 1018,
  humidityPct = 54,
  className,
  ...props
}: WeatherGridCardProps) {
  const { playSound } = useForma();
  const [unit, setUnit] = React.useState<"C" | "F">("C");

  const convert = (c: number) =>
    unit === "C" ? c : Math.round((c * 9) / 5 + 32);

  return (
    <div
      className={cn("forma-frame flex flex-col bg-[var(--forma-surface)]", className)}
      {...props}
    >
      <div className="forma-mono flex items-center justify-between border-b border-[var(--forma-border)] bg-[var(--forma-surface-alt)] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.12em]">
        <span>METEO · {station}</span>
        <button
          type="button"
          onClick={() => {
            playSound("keyClick");
            setUnit((u) => (u === "C" ? "F" : "C"));
          }}
          className="cursor-pointer border border-[var(--forma-border)] bg-[var(--forma-surface)] px-2 py-0.5 text-[11px] font-bold text-[var(--forma-fg)]"
        >
          °{unit} ⇄ °{unit === "C" ? "F" : "C"}
        </button>
      </div>

      <div className="grid grid-cols-12 items-center gap-4 p-4">
        <div className="col-span-7 flex flex-col gap-1">
          <div className="forma-display forma-tabular text-5xl font-bold leading-none text-[var(--forma-fg)]">
            {convert(tempC)}°{unit}
          </div>
          <div className="forma-mono text-xs font-bold uppercase tracking-[0.08em] text-[var(--forma-accent)]">
            {condition}
          </div>
          <div className="forma-mono forma-tabular mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-[var(--forma-muted)]">
            <span>QNH {pressureHpa} hPa</span>
            <span>RH {humidityPct}%</span>
            <span>WIND {windKmh} km/h</span>
          </div>
        </div>

        <div className="col-span-5 flex flex-col items-center">
          <svg
            width="84"
            height="84"
            viewBox="0 0 84 84"
            role="img"
            aria-label={`Wind vector ${windDeg} degrees`}
          >
            <circle
              cx="42"
              cy="42"
              r="34"
              fill="none"
              stroke="var(--forma-border)"
              strokeWidth="1.5"
            />
            <text x="42" y="16" textAnchor="middle" fontSize="8" fontFamily="var(--forma-font-mono)" fill="var(--forma-muted)">N</text>
            <text x="70" y="45" textAnchor="middle" fontSize="8" fontFamily="var(--forma-font-mono)" fill="var(--forma-muted)">E</text>
            <text x="42" y="74" textAnchor="middle" fontSize="8" fontFamily="var(--forma-font-mono)" fill="var(--forma-muted)">S</text>
            <text x="14" y="45" textAnchor="middle" fontSize="8" fontFamily="var(--forma-font-mono)" fill="var(--forma-muted)">W</text>
            <g transform={`rotate(${windDeg} 42 42)`}>
              <line x1="42" y1="60" x2="42" y2="22" stroke="var(--forma-accent)" strokeWidth="2.5" />
              <polygon points="42,18 37,27 47,27" fill="var(--forma-accent)" />
            </g>
          </svg>
          <span className="forma-mono forma-tabular text-[11px] font-bold text-[var(--forma-muted)]">
            AZIMUTH {windDeg}°
          </span>
        </div>
      </div>

      <div className="grid grid-cols-4 border-t border-[var(--forma-border)] divide-x divide-[var(--forma-border-subtle)] bg-[var(--forma-surface-alt)]">
        {HOURLY_C.map((h) => (
          <div key={h.hr} className="forma-mono forma-tabular flex flex-col items-center py-2">
            <span className="text-[11px] text-[var(--forma-muted)]">{h.hr}</span>
            <span className="text-xs font-bold text-[var(--forma-fg)]">
              {convert(h.c)}°
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
