/**
 * @registry
 * name="prompt-library"
 * type="block"
 * title="PromptLibrary"
 * description="Indexed Swiss catalog of reusable AI prompts with category codes, instant filtering, and one-click clipboard copy."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn, writeClipboardText } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";

export interface PromptTemplateItem {
  id: string;
  code: string;
  category: string;
  title: string;
  prompt: string;
}

export interface PromptLibraryProps extends React.HTMLAttributes<HTMLDivElement> {
  items?: PromptTemplateItem[];
}

const DEFAULT_PROMPTS: PromptTemplateItem[] = [
  {
    id: "p1",
    code: "PRM-01",
    category: "GRID",
    title: "Swiss 12-Column Landing Layout",
    prompt: "Build a bilingual EN/VI hero using FormaProvider, SwissGridSystem, SplitFlapBoard, and SwissRailwayClock with 0px corners.",
  },
  {
    id: "p2",
    code: "PRM-02",
    category: "TUI",
    title: "High-Density DevOps Terminal",
    prompt: "Compose a Bloomberg-style ops console with TuiPane, DataTable (J/K keyboard nav), ExecutionTrace, and TuiStatusBar.",
  },
  {
    id: "p3",
    code: "PRM-03",
    category: "AUDIT",
    title: "Contrast & Vietnamese Diacritic Audit",
    prompt: "Audit all Light/Dark movement tokens for strong readability and verify Vietnamese diacritic legibility at 11px–64px.",
  },
];

export function PromptLibrary({
  items = DEFAULT_PROMPTS,
  className,
  ...props
}: PromptLibraryProps) {
  const { playSound } = useForma();
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<string>("ALL");
  const [copiedId, setCopiedId] = React.useState<string | null>(null);
  const [errorId, setErrorId] = React.useState<string | null>(null);
  const timerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const categories = React.useMemo(
    () => ["ALL", ...Array.from(new Set(items.map((i) => i.category)))],
    [items],
  );

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (category !== "ALL" && item.category !== category) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q) ||
        item.prompt.toLowerCase().includes(q)
      );
    });
  }, [items, query, category]);

  const copyPrompt = async (item: PromptTemplateItem) => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setErrorId(null);
    const ok = await writeClipboardText(item.prompt);
    if (!ok) {
      setCopiedId(null);
      setErrorId(item.id);
      return;
    }
    playSound("confirm");
    setCopiedId(item.id);
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      setCopiedId(null);
    }, 1500);
  };

  return (
    <div
      className={cn("forma-frame flex flex-col bg-[var(--forma-surface)]", className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--forma-border)] bg-[var(--forma-surface-alt)] px-3 py-2">
        <div className="flex flex-wrap items-center gap-1">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                playSound("keyClick");
                setCategory(cat);
              }}
              className={cn(
                "forma-mono cursor-pointer border border-[var(--forma-border)] px-2 py-0.5 text-[11px] font-bold uppercase",
                category === cat
                  ? "bg-[var(--forma-fg)] text-[var(--forma-bg)]"
                  : "bg-[var(--forma-surface)] text-[var(--forma-fg)]",
              )}
            >
              {cat}
            </button>
          ))}
        </div>
        <input
          type="search"
          aria-label="Search prompts"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter prompt code or keyword…"
          className="forma-inset forma-mono h-8 sm:h-7 w-52 bg-[var(--forma-surface)] px-2 text-base sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--forma-focus-ring)]"
        />
      </div>

      <div className="divide-y divide-[var(--forma-border-subtle)]">
        {filtered.map((item) => (
          <div key={item.id} className="flex flex-col gap-2 p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="forma-mono bg-[var(--forma-accent)] px-1.5 py-0.5 text-[11px] font-bold text-[var(--forma-accent-fg)]">
                  {item.code}
                </span>
                <span className="forma-mono text-[11px] font-bold uppercase text-[var(--forma-muted)]">
                  {item.category}
                </span>
                <span className="text-xs font-bold text-[var(--forma-fg)]">
                  {item.title}
                </span>
              </div>
              <button
                type="button"
                onClick={() => copyPrompt(item)}
                className="forma-interactive forma-mono bg-[var(--forma-surface-alt)] px-2.5 py-1 text-[11px] font-bold uppercase text-[var(--forma-fg)]"
              >
                {copiedId === item.id
                  ? "COPIED ✓"
                  : errorId === item.id
                    ? "RETRY COPY"
                    : "COPY PROMPT"}
              </button>
            </div>
            <p className="forma-mono bg-[var(--forma-bg)] border border-[var(--forma-border-subtle)] px-3 py-2 text-[11px] text-[var(--forma-muted)] leading-relaxed">
              {item.prompt}
            </p>
            {errorId === item.id ? (
              <span
                role="alert"
                className="forma-mono text-[11px] font-semibold text-[var(--forma-danger)]"
              >
                Clipboard unavailable — select prompt text above to copy manually or retry.
              </span>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}
