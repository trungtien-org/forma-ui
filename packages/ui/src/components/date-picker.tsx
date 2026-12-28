/**
 * @registry
 * name="date-picker"
 * type="ui"
 * title="DatePicker"
 * description="ISO-8601 date selector pairing a Swiss grid Calendar inside an accessible Popover trigger."
 * dependencies="@base-ui/react"
 * registryDependencies="forma-provider, popover, calendar"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import { Calendar } from "./calendar";

export interface DatePickerProps {
  value?: Date | null;
  defaultValue?: Date | null;
  onChange?: (date: Date | null) => void;
  placeholder?: string;
  className?: string;
  label?: string;
}

function formatIso(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function DatePicker({
  value,
  defaultValue = null,
  onChange,
  placeholder = "YYYY-MM-DD",
  className,
  label,
}: DatePickerProps) {
  const [internal, setInternal] = React.useState<Date | null>(defaultValue);
  const [open, setOpen] = React.useState(false);
  const selected = value !== undefined ? value : internal;

  const handleSelect = (d: Date) => {
    if (value === undefined) setInternal(d);
    onChange?.(d);
    setOpen(false);
  };

  return (
    <div className={cn("inline-flex flex-col gap-1.5", className)}>
      {label ? (
        <span className="forma-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--forma-muted)]">
          {label}
        </span>
      ) : null}
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          render={
            <button
              type="button"
              className="forma-interactive forma-mono forma-tabular inline-flex h-[var(--forma-control-h)] min-w-[200px] items-center justify-between gap-3 bg-[var(--forma-surface)] px-3 text-xs font-semibold text-[var(--forma-fg)]"
            />
          }
        >
          <span className={selected ? "text-[var(--forma-fg)]" : "text-[var(--forma-muted)]"}>
            {selected ? formatIso(selected) : placeholder}
          </span>
          <span className="text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--forma-accent)]">
            CAL ▾
          </span>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0 border-0 shadow-none bg-transparent">
          <div className="flex flex-col gap-2">
            <Calendar value={selected} onSelect={handleSelect} />
            <div className="forma-frame flex items-center justify-between px-3 py-1.5 bg-[var(--forma-surface-alt)]">
              <button
                type="button"
                onClick={() => handleSelect(new Date())}
                className="forma-mono cursor-pointer text-[10px] font-bold uppercase text-[var(--forma-accent)] hover:underline"
              >
                TODAY
              </button>
              {selected ? (
                <button
                  type="button"
                  onClick={() => {
                    if (value === undefined) setInternal(null);
                    onChange?.(null);
                    setOpen(false);
                  }}
                  className="forma-mono cursor-pointer text-[10px] font-bold uppercase text-[var(--forma-muted)] hover:text-[var(--forma-fg)]"
                >
                  CLEAR ×
                </button>
              ) : null}
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
