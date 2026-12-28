/**
 * @registry
 * name="calendar"
 * type="ui"
 * title="Calendar"
 * description="Swiss mathematical grid calendar with tabular numerals, ISO month header, today marker, and keyboard-accessible date selection."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";

export interface CalendarProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect" | "defaultValue"> {
  value?: Date | null;
  defaultValue?: Date | null;
  onSelect?: (date: Date) => void;
  weekStartsOn?: 0 | 1;
  highlightedDates?: string[]; // YYYY-MM-DD
}

const WEEKDAYS_MON = ["MO", "TU", "WE", "TH", "FR", "SA", "SU"];
const WEEKDAYS_SUN = ["SU", "MO", "TU", "WE", "TH", "FR", "SA"];
const MONTHS = [
  "JANUARY",
  "FEBRUARY",
  "MARCH",
  "APRIL",
  "MAY",
  "JUNE",
  "JULY",
  "AUGUST",
  "SEPTEMBER",
  "OCTOBER",
  "NOVEMBER",
  "DECEMBER",
];

function toIsoDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function Calendar({
  value,
  defaultValue,
  onSelect,
  weekStartsOn = 1,
  highlightedDates = [],
  className,
  ...props
}: CalendarProps) {
  const { playSound } = useForma();
  const today = React.useMemo(() => new Date(), []);
  const [internal, setInternal] = React.useState<Date | null>(
    defaultValue ?? today,
  );
  const selected = value !== undefined ? value : internal;

  const [viewYear, setViewYear] = React.useState(
    (selected ?? today).getFullYear(),
  );
  const [viewMonth, setViewMonth] = React.useState(
    (selected ?? today).getMonth(),
  );

  const highlightSet = React.useMemo(
    () => new Set(highlightedDates),
    [highlightedDates],
  );

  const weekdays = weekStartsOn === 1 ? WEEKDAYS_MON : WEEKDAYS_SUN;

  const firstOfMonth = new Date(viewYear, viewMonth, 1);
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const rawStartDay = firstOfMonth.getDay();
  const offset =
    weekStartsOn === 1 ? (rawStartDay + 6) % 7 : rawStartDay;

  const cells: Array<Date | null> = [];
  for (let i = 0; i < offset; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push(new Date(viewYear, viewMonth, d));
  }
  while (cells.length % 7 !== 0) cells.push(null);

  const goMonth = (delta: number) => {
    playSound("keyClick");
    const next = new Date(viewYear, viewMonth + delta, 1);
    setViewYear(next.getFullYear());
    setViewMonth(next.getMonth());
  };

  const handlePick = (date: Date) => {
    playSound("keyClick");
    if (value === undefined) setInternal(date);
    onSelect?.(date);
  };

  const todayIso = toIsoDate(today);
  const selectedIso = selected ? toIsoDate(selected) : null;

  return (
    <div
      className={cn(
        "forma-frame w-full max-w-[320px] bg-[var(--forma-surface)] p-3",
        className,
      )}
      {...props}
    >
      <div className="mb-3 flex items-center justify-between border-b border-[var(--forma-border)] pb-2">
        <button
          type="button"
          aria-label="Previous month"
          onClick={() => goMonth(-1)}
          className="forma-interactive forma-mono flex h-7 w-7 items-center justify-center bg-[var(--forma-surface-alt)] text-xs font-bold"
        >
          ←
        </button>
        <div className="forma-mono text-xs font-bold uppercase tracking-[0.12em] text-[var(--forma-fg)]">
          {MONTHS[viewMonth]} · {viewYear}
        </div>
        <button
          type="button"
          aria-label="Next month"
          onClick={() => goMonth(1)}
          className="forma-interactive forma-mono flex h-7 w-7 items-center justify-center bg-[var(--forma-surface-alt)] text-xs font-bold"
        >
          →
        </button>
      </div>

      <div className="grid grid-cols-7 gap-px bg-[var(--forma-border-subtle)] border border-[var(--forma-border-subtle)]">
        {weekdays.map((wd) => (
          <div
            key={wd}
            className="forma-mono bg-[var(--forma-surface-alt)] py-1.5 text-center text-[10px] font-bold tracking-[0.1em] text-[var(--forma-muted)]"
          >
            {wd}
          </div>
        ))}
        {cells.map((cell, idx) => {
          if (!cell) {
            return (
              <div
                key={`empty-${idx}`}
                className="h-9 bg-[var(--forma-bg)]/60"
              />
            );
          }
          const iso = toIsoDate(cell);
          const isSelected = selectedIso === iso;
          const isToday = todayIso === iso;
          const isMarked = highlightSet.has(iso);
          return (
            <button
              key={iso}
              type="button"
              onClick={() => handlePick(cell)}
              aria-pressed={isSelected}
              aria-label={iso}
              className={cn(
                "forma-mono forma-tabular relative flex h-9 cursor-pointer items-center justify-center text-xs font-semibold transition-colors",
                isSelected
                  ? "bg-[var(--forma-accent)] text-[var(--forma-accent-fg)] font-bold"
                  : isToday
                    ? "bg-[var(--forma-fg)] text-[var(--forma-bg)] font-bold"
                    : "bg-[var(--forma-surface)] text-[var(--forma-fg)] hover:bg-[var(--forma-surface-alt)]",
              )}
            >
              <span>{String(cell.getDate()).padStart(2, "0")}</span>
              {isMarked && !isSelected ? (
                <span
                  aria-hidden="true"
                  className="absolute bottom-1 h-1 w-1 bg-[var(--forma-accent)]"
                />
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}
