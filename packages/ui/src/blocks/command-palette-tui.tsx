/**
 * @registry
 * name="command-palette-tui"
 * type="block"
 * title="CommandPaletteTui"
 * description="Keyboard-first high-density TUI command palette with fuzzy filtering, J/K navigation, group headers, and persistent keybind hint bar."
 * dependencies=""
 * registryDependencies="forma-provider, kbd, forma-icons"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { Kbd } from "../components/kbd";
import { CloseIcon, SearchIcon } from "../icons/FormaIcon";
import { useForma } from "../provider/FormaProvider";

export interface TuiCommandItem {
  id: string;
  label: string;
  group: string;
  shortcut?: string;
  description?: string;
  onSelect: () => void;
}

export interface CommandPaletteTuiProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  commands: TuiCommandItem[];
  placeholder?: string;
  title?: string;
  className?: string;
}

export function CommandPaletteTui({
  open,
  onOpenChange,
  commands,
  placeholder = "Type a command or jump to movement…",
  title = "FORMA COMMAND PALETTE",
  className,
}: CommandPaletteTuiProps) {
  const { playSound } = useForma();
  const [query, setQuery] = React.useState("");
  const [activeIndex, setActiveIndex] = React.useState(0);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(q) ||
        cmd.group.toLowerCase().includes(q) ||
        (cmd.description?.toLowerCase().includes(q) ?? false),
    );
  }, [commands, query]);

  React.useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  React.useEffect(() => {
    if (!open) return;
    setQuery("");
    window.setTimeout(() => inputRef.current?.focus(), 10);
  }, [open]);

  React.useEffect(() => {
    const onGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      } else if (open && e.key === "Escape") {
        e.preventDefault();
        onOpenChange(false);
      }
    };
    window.addEventListener("keydown", onGlobalKey);
    return () => window.removeEventListener("keydown", onGlobalKey);
  }, [open, onOpenChange]);

  if (!open) return null;

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown" || (e.ctrlKey && e.key === "j")) {
      e.preventDefault();
      setActiveIndex((i) => Math.min(filtered.length - 1, i + 1));
    } else if (e.key === "ArrowUp" || (e.ctrlKey && e.key === "k")) {
      e.preventDefault();
      setActiveIndex((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault();
      playSound("confirm");
      filtered[activeIndex].onSelect();
      onOpenChange(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-[70] flex items-start justify-center bg-black/65 pt-[12vh] px-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onOpenChange(false);
      }}
    >
      <div
        className={cn(
          "forma-frame w-full max-w-xl bg-[var(--forma-surface)] overflow-hidden",
          className,
        )}
      >
        <div className="flex items-center justify-between border-b border-[var(--forma-border)] bg-[var(--forma-surface-alt)] px-3.5 py-2">
          <span className="forma-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--forma-fg)]">
            ┌─[ {title} ]─┐
          </span>
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            aria-label="Close palette"
            className="text-[var(--forma-muted)] hover:text-[var(--forma-fg)] cursor-pointer"
          >
            <CloseIcon size={15} />
          </button>
        </div>

        <div className="flex items-center gap-2.5 border-b border-[var(--forma-border-subtle)] px-3.5 py-2.5">
          <SearchIcon size={16} className="text-[var(--forma-accent)] shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            className="forma-mono w-full bg-transparent text-sm text-[var(--forma-fg)] placeholder:text-[var(--forma-muted)] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--forma-focus-ring)]"
          />
          <Kbd>ESC</Kbd>
        </div>

        <div className="max-h-80 overflow-y-auto divide-y divide-[var(--forma-border-subtle)]">
          {filtered.length === 0 ? (
            <div className="forma-mono px-4 py-8 text-center text-xs text-[var(--forma-muted)]">
              NO MATCHING COMMANDS
            </div>
          ) : (
            filtered.map((cmd, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={cmd.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    playSound("confirm");
                    cmd.onSelect();
                    onOpenChange(false);
                  }}
                  className={cn(
                    "flex w-full cursor-pointer items-center justify-between gap-4 px-3.5 py-2.5 text-left transition-colors",
                    active
                      ? "bg-[var(--forma-accent)] text-[var(--forma-accent-fg)]"
                      : "bg-transparent text-[var(--forma-fg)] hover:bg-[var(--forma-surface-alt)]",
                  )}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="forma-mono text-[11px] uppercase tracking-[0.1em] opacity-75 shrink-0 w-16">
                      {cmd.group}
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold truncate">
                        {cmd.label}
                      </div>
                      {cmd.description ? (
                        <div className="text-xs opacity-75 truncate">
                          {cmd.description}
                        </div>
                      ) : null}
                    </div>
                  </div>
                  {cmd.shortcut ? (
                    <span className="forma-mono text-[11px] font-bold border border-current/40 px-1.5 py-0.5 shrink-0">
                      {cmd.shortcut}
                    </span>
                  ) : null}
                </button>
              );
            })
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--forma-border)] bg-[var(--forma-surface-alt)] px-3.5 py-2 forma-mono text-[11px] text-[var(--forma-muted)]">
          <div className="flex items-center gap-3">
            <span>
              <Kbd>↑↓</Kbd> Navigate
            </span>
            <span>
              <Kbd>↵</Kbd> Execute
            </span>
            <span>
              <Kbd>ESC</Kbd> Close
            </span>
          </div>
          <span>{filtered.length} CMD</span>
        </div>
      </div>
    </div>
  );
}
