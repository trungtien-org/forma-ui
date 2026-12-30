/**
 * @registry
 * name="project-checklist"
 * type="block"
 * title="ProjectChecklist"
 * description="Numbered technical engineering checklist with live completion ratio bar, interactive toggle states, and inline item append."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";

export interface ChecklistItem {
  id: string;
  label: string;
  done: boolean;
  tag?: string;
}

export interface ProjectChecklistProps
  extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  initialItems?: ChecklistItem[];
}

const DEFAULT_ITEMS: ChecklistItem[] = [
  { id: "c1", label: "Lock 5 graphic movements in Light & Dark", done: true, tag: "TOKENS" },
  { id: "c2", label: "Verify 100% live showcase registry coverage", done: true, tag: "CI" },
  { id: "c3", label: "Capture Playwright Visual QA at 1440px & 390px", done: false, tag: "QA" },
  { id: "c4", label: "Deploy updated registry.json to GitHub Pages", done: false, tag: "RELEASE" },
];

export function ProjectChecklist({
  title = "RELEASE GATE CHECKLIST",
  initialItems = DEFAULT_ITEMS,
  className,
  ...props
}: ProjectChecklistProps) {
  const { playSound } = useForma();
  const [items, setItems] = React.useState<ChecklistItem[]>(initialItems);
  const [draft, setDraft] = React.useState("");

  const doneCount = items.filter((i) => i.done).length;
  const pct = items.length > 0 ? Math.round((doneCount / items.length) * 100) : 0;

  const toggle = (id: string) => {
    playSound("keyClick");
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, done: !i.done } : i)),
    );
  };

  const add = (e: React.FormEvent) => {
    e.preventDefault();
    const label = draft.trim();
    if (!label) return;
    playSound("confirm");
    setItems((prev) => [...prev, { id: `c-${Date.now()}`, label, done: false, tag: "TASK" }]);
    setDraft("");
  };

  return (
    <div
      className={cn("forma-frame flex flex-col bg-[var(--forma-surface)]", className)}
      {...props}
    >
      <div className="border-b border-[var(--forma-border)] bg-[var(--forma-surface-alt)] px-4 py-2.5">
        <div className="forma-mono flex items-center justify-between text-xs font-bold uppercase tracking-[0.1em]">
          <span>{title}</span>
          <span className="forma-tabular text-[var(--forma-accent)]">
            {doneCount}/{items.length} ({pct}%)
          </span>
        </div>
        <div className="mt-2 h-1.5 w-full bg-[var(--forma-bg)] border border-[var(--forma-border-subtle)]">
          <div
            className="h-full bg-[var(--forma-accent)] transition-[transform,opacity,background-color,color,border-color,box-shadow]"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      <ul className="divide-y divide-[var(--forma-border-subtle)]">
        {items.map((item, idx) => (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => toggle(item.id)}
              className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-2.5 text-left hover:bg-[var(--forma-surface-alt)]/60"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className={cn(
                    "forma-mono flex h-4 w-4 shrink-0 items-center justify-center border border-[var(--forma-border)] text-[11px] font-bold",
                    item.done
                      ? "bg-[var(--forma-fg)] text-[var(--forma-bg)]"
                      : "bg-[var(--forma-surface)]",
                  )}
                >
                  {item.done ? "✓" : ""}
                </span>
                <span className="forma-mono text-[11px] font-bold text-[var(--forma-muted)]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span
                  className={cn(
                    "text-xs font-medium truncate",
                    item.done
                      ? "line-through text-[var(--forma-muted)]"
                      : "text-[var(--forma-fg)]",
                  )}
                >
                  {item.label}
                </span>
              </div>
              {item.tag ? (
                <span className="forma-mono shrink-0 border border-[var(--forma-border-subtle)] px-1.5 py-0.5 text-[11px] font-bold uppercase text-[var(--forma-muted)]">
                  {item.tag}
                </span>
              ) : null}
            </button>
          </li>
        ))}
      </ul>

      <form
        onSubmit={add}
        className="flex border-t border-[var(--forma-border)] bg-[var(--forma-surface-alt)]"
      >
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Add verification item…"
          className="forma-mono flex-1 bg-transparent px-3 py-2 text-base sm:text-sm text-[var(--forma-fg)] placeholder:text-[var(--forma-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--forma-focus-ring)]"
        />
        <button
          type="submit"
          className="forma-mono cursor-pointer border-l border-[var(--forma-border)] bg-[var(--forma-fg)] px-3 text-[11px] font-bold uppercase text-[var(--forma-bg)]"
        >
          + ADD
        </button>
      </form>
    </div>
  );
}
