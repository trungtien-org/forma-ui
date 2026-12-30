/**
 * @registry
 * name="interactive-terminal"
 * type="block"
 * title="InteractiveTerminal"
 * description="Executable TUI command shell supporting live theme switching, grid inspection, system status, and custom command handlers."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";
import { FORMA_THEMES, type FormaTheme } from "../lib/types";

export interface TerminalLine {
  id: string;
  kind: "input" | "output" | "accent" | "error";
  text: string;
}

export interface InteractiveTerminalProps
  extends React.HTMLAttributes<HTMLDivElement> {
  promptLabel?: string;
  title?: string;
}

export function InteractiveTerminal({
  promptLabel = "forma@zurich:~$",
  title = "FORMA-SH · INTERACTIVE SHELL",
  className,
  ...props
}: InteractiveTerminalProps) {
  const { theme, setTheme, mode, toggleMode, gridOverlay, toggleGridOverlay, playSound } =
    useForma();
  const [input, setInput] = React.useState("");
  const [lines, setLines] = React.useState<TerminalLine[]>([
    { id: "l1", kind: "accent", text: "FORMA-UI SHELL v2.3 — type 'help' for live commands." },
    { id: "l2", kind: "output", text: "Try: status | theme bauhaus | mode | grid | clear" },
  ]);

  const runCommand = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;
    playSound("keyClick");
    const [head, ...rest] = cmd.split(/\s+/);
    const lower = head.toLowerCase();

    if (lower === "clear") {
      setLines([]);
      return;
    }

    const out: TerminalLine[] = [
      { id: `in-${Date.now()}`, kind: "input", text: `${promptLabel} ${cmd}` },
    ];

    if (lower === "help") {
      out.push({
        id: `o-${Date.now()}`,
        kind: "output",
        text: "Commands: help, status, theme <swiss|bauhaus|brutal|tui|poster>, mode, grid, date, clear",
      });
    } else if (lower === "status") {
      out.push({
        id: `o-${Date.now()}`,
        kind: "accent",
        text: `THEME=${theme.toUpperCase()} · MODE=${mode.toUpperCase()} · GRID=${gridOverlay ? "ON" : "OFF"} · REGISTRY=LIVE`,
      });
    } else if (lower === "theme") {
      const target = rest[0]?.toLowerCase() as FormaTheme | undefined;
      if (target && FORMA_THEMES.includes(target)) {
        setTheme(target);
        out.push({
          id: `o-${Date.now()}`,
          kind: "accent",
          text: `Switched active movement to '${target}'.`,
        });
      } else {
        out.push({
          id: `o-${Date.now()}`,
          kind: "error",
          text: `Unknown theme. Choose: ${FORMA_THEMES.join(" | ")}`,
        });
      }
    } else if (lower === "mode") {
      toggleMode();
      out.push({
        id: `o-${Date.now()}`,
        kind: "accent",
        text: `Toggled color mode (next: ${mode === "light" ? "dark" : "light"}).`,
      });
    } else if (lower === "grid") {
      toggleGridOverlay();
      out.push({
        id: `o-${Date.now()}`,
        kind: "accent",
        text: `12-column Swiss grid overlay ${gridOverlay ? "hidden" : "enabled"}.`,
      });
    } else if (lower === "date") {
      out.push({
        id: `o-${Date.now()}`,
        kind: "output",
        text: new Date().toISOString(),
      });
    } else {
      out.push({
        id: `o-${Date.now()}`,
        kind: "error",
        text: `sh: command not found: ${head} (try 'help')`,
      });
    }

    setLines((prev) => [...prev.slice(-16), ...out]);
  };

  return (
    <div
      className={cn(
        "forma-frame flex flex-col bg-[var(--forma-term-bg)] text-[var(--forma-term-fg)] border-[var(--forma-border)]",
        className,
      )}
      {...props}
    >
      <div className="forma-mono flex flex-wrap items-center justify-between gap-2 border-b border-[var(--forma-term-border)] bg-[var(--forma-term-header)] px-3 py-2 text-[11px] font-bold uppercase tracking-[0.1em]">
        <span className="text-[var(--forma-term-accent)]">┌─[ {title} ]─┐</span>
        <div className="flex items-center gap-1.5">
          {(["status", "grid", "mode"] as const).map((quick) => (
            <button
              key={quick}
              type="button"
              onClick={() => runCommand(quick)}
              className="cursor-pointer border border-[var(--forma-term-border)] px-2 py-0.5 text-[11px] text-[var(--forma-term-fg)] hover:border-[var(--forma-term-accent)] hover:text-[var(--forma-term-accent)]"
            >
              {quick}
            </button>
          ))}
        </div>
      </div>

      <div className="forma-mono flex flex-col gap-1 p-3 text-xs min-h-[140px] max-h-[210px] overflow-y-auto">
        {lines.map((line) => (
          <div
            key={line.id}
            className={cn(
              "break-words",
              line.kind === "input" && "text-[var(--forma-term-muted)]",
              line.kind === "output" && "text-[var(--forma-term-fg)]",
              line.kind === "accent" && "text-[var(--forma-term-ok)] font-semibold",
              line.kind === "error" && "text-[var(--forma-term-err)]",
            )}
          >
            {line.text}
          </div>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          runCommand(input);
          setInput("");
        }}
        className="forma-mono flex items-center gap-2 border-t border-[var(--forma-term-border)] bg-[var(--forma-term-input-bg)] px-3 py-2 text-xs"
      >
        <span className="text-[var(--forma-term-accent)] font-bold shrink-0">{promptLabel}</span>
        <input
          type="text"
          aria-label="Terminal command input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type 'help' or 'theme brutal'…"
          className="min-w-0 flex-1 bg-transparent text-base sm:text-xs text-[var(--forma-term-fg)] placeholder:text-[var(--forma-term-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--forma-term-accent)]"
        />
      </form>
    </div>
  );
}
