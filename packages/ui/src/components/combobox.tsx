/**
 * @registry
 * name="combobox"
 * type="ui"
 * title="Combobox"
 * description="Keyboard-first searchable selector with live filtering, metadata codes, and Swiss tabular highlight."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";

export interface ComboboxOption {
  value: string;
  label: string;
  meta?: string;
}

export interface ComboboxProps {
  options: ComboboxOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  emptyText?: string;
  className?: string;
}

export function Combobox({
  options,
  value,
  defaultValue = "",
  onValueChange,
  placeholder = "Search or select…",
  emptyText = "NO MATCHING RECORD",
  className,
}: ComboboxProps) {
  const { playSound } = useForma();
  const [internal, setInternal] = React.useState(defaultValue);
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [activeIdx, setActiveIdx] = React.useState(0);
  const rootRef = React.useRef<HTMLDivElement>(null);

  const selectedValue = value !== undefined ? value : internal;
  const selectedOption = options.find((o) => o.value === selectedValue);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter(
      (o) =>
        o.label.toLowerCase().includes(q) ||
        o.value.toLowerCase().includes(q) ||
        (o.meta && o.meta.toLowerCase().includes(q)),
    );
  }, [options, query]);

  React.useEffect(() => {
    setActiveIdx(0);
  }, [query, open]);

  React.useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, [open]);

  const choose = (opt: ComboboxOption) => {
    playSound("keyClick");
    if (value === undefined) setInternal(opt.value);
    onValueChange?.(opt.value);
    setQuery("");
    setOpen(false);
  };

  return (
    <div ref={rootRef} className={cn("relative w-full", className)}>
      <div className="forma-inset flex h-[var(--forma-control-h)] items-center gap-2 px-3 bg-[var(--forma-surface)]">
        <input
          type="text"
          role="combobox"
          aria-expanded={open}
          aria-autocomplete="list"
          value={open ? query : (selectedOption?.label ?? query)}
          placeholder={placeholder}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            if (!open) setOpen(true);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setOpen(true);
              setActiveIdx((i) => Math.min(i + 1, Math.max(filtered.length - 1, 0)));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActiveIdx((i) => Math.max(i - 1, 0));
            } else if (e.key === "Enter" && open && filtered[activeIdx]) {
              e.preventDefault();
              choose(filtered[activeIdx]);
            } else if (e.key === "Escape") {
              setOpen(false);
              setQuery("");
            }
          }}
          className="w-full bg-transparent text-base sm:text-sm font-medium text-[var(--forma-fg)] placeholder:text-[var(--forma-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--forma-focus-ring)]"
        />
        {selectedOption?.meta && !open ? (
          <span className="forma-mono text-[11px] font-bold text-[var(--forma-accent)] shrink-0">
            {selectedOption.meta}
          </span>
        ) : null}
        <button
          type="button"
          aria-label="Toggle options"
          onClick={() => setOpen((o) => !o)}
          className="forma-mono cursor-pointer text-[11px] font-bold text-[var(--forma-muted)] hover:text-[var(--forma-fg)]"
        >
          {open ? "▴" : "▾"}
        </button>
      </div>

      {open ? (
        <div
          role="listbox"
          className="forma-frame absolute left-0 right-0 top-[calc(100%+4px)] z-50 max-h-56 overflow-y-auto bg-[var(--forma-surface)] p-1"
        >
          {filtered.length === 0 ? (
            <div className="forma-mono px-2.5 py-3 text-center text-[11px] text-[var(--forma-muted)]">
              {emptyText}
            </div>
          ) : (
            filtered.map((opt, idx) => {
              const isSelected = opt.value === selectedValue;
              const isActive = idx === activeIdx;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => choose(opt)}
                  className={cn(
                    "flex w-full cursor-pointer items-center justify-between gap-3 px-2.5 py-2 text-left text-xs font-medium",
                    isActive
                      ? "bg-[var(--forma-accent)] text-[var(--forma-accent-fg)]"
                      : "text-[var(--forma-fg)]",
                  )}
                >
                  <span className="truncate">
                    {isSelected ? "■ " : ""}
                    {opt.label}
                  </span>
                  {opt.meta ? (
                    <span className="forma-mono text-[11px] opacity-80 shrink-0">
                      {opt.meta}
                    </span>
                  ) : null}
                </button>
              );
            })
          )}
        </div>
      ) : null}
    </div>
  );
}
