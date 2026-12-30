/**
 * @registry
 * name="kanban-board"
 * type="block"
 * title="KanbanBoard"
 * description="Numbered Swiss 01/02/03 editorial kanban board with live card transfers across columns and quick card creation."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";

export interface KanbanCardItem {
  id: string;
  code: string;
  title: string;
  tag: string;
  columnId: string;
}

export interface KanbanColumnDef {
  id: string;
  index: string;
  title: string;
}

export interface KanbanBoardProps extends React.HTMLAttributes<HTMLDivElement> {
  columns?: KanbanColumnDef[];
  initialCards?: KanbanCardItem[];
}

const DEFAULT_COLUMNS: KanbanColumnDef[] = [
  { id: "backlog", index: "01", title: "SPECIFICATION" },
  { id: "progress", index: "02", title: "IN PRODUCTION" },
  { id: "verified", index: "03", title: "VERIFIED" },
];

const DEFAULT_CARDS: KanbanCardItem[] = [
  { id: "k1", code: "FRM-101", title: "Calibrate DIN √2 poster export", tag: "SWISS", columnId: "backlog" },
  { id: "k2", code: "FRM-102", title: "Add Manhattan 90° DataFlow", tag: "SVG", columnId: "progress" },
  { id: "k3", code: "FRM-103", title: "Verify Vietnamese diacritics", tag: "TYPE", columnId: "progress" },
  { id: "k4", code: "FRM-104", title: "Lock SBB 58.5s clock sweep", tag: "CORE", columnId: "verified" },
];

export function KanbanBoard({
  columns = DEFAULT_COLUMNS,
  initialCards = DEFAULT_CARDS,
  className,
  ...props
}: KanbanBoardProps) {
  const { playSound } = useForma();
  const [cards, setCards] = React.useState<KanbanCardItem[]>(initialCards);
  const [draft, setDraft] = React.useState("");

  const moveCard = (cardId: string, delta: -1 | 1) => {
    playSound("keyClick");
    setCards((prev) =>
      prev.map((card) => {
        if (card.id !== cardId) return card;
        const idx = columns.findIndex((c) => c.id === card.columnId);
        const target = columns[idx + delta];
        return target ? { ...card, columnId: target.id } : card;
      }),
    );
  };

  const addCard = (e: React.FormEvent) => {
    e.preventDefault();
    const title = draft.trim();
    if (!title || columns.length === 0) return;
    playSound("confirm");
    setCards((prev) => [
      {
        id: `k-${Date.now()}`,
        code: `FRM-${105 + prev.length}`,
        title,
        tag: "NEW",
        columnId: columns[0].id,
      },
      ...prev,
    ]);
    setDraft("");
  };

  return (
    <div className={cn("flex flex-col gap-3", className)} {...props}>
      <form
        onSubmit={addCard}
        className="flex flex-wrap items-center gap-2 border-b border-[var(--forma-border)] pb-3"
      >
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Add new task to 01 SPECIFICATION…"
          className="forma-inset forma-mono h-9 sm:h-8 min-w-[200px] flex-1 bg-[var(--forma-surface)] px-3 text-base sm:text-sm text-[var(--forma-fg)] placeholder:text-[var(--forma-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--forma-focus-ring)]"
        />
        <button
          type="submit"
          className="forma-interactive forma-mono h-8 bg-[var(--forma-accent)] px-3 text-[11px] font-bold uppercase text-[var(--forma-accent-fg)]"
        >
          + APPEND CARD
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {columns.map((col, colIdx) => {
          const colCards = cards.filter((c) => c.columnId === col.id);
          return (
            <div
              key={col.id}
              className="forma-frame flex flex-col bg-[var(--forma-surface-alt)]"
            >
              <div className="forma-mono flex items-center justify-between border-b border-[var(--forma-border)] bg-[var(--forma-surface)] px-3 py-2">
                <div className="flex items-center gap-2">
                  <span className="bg-[var(--forma-fg)] px-1.5 py-0.5 text-[11px] font-bold text-[var(--forma-bg)]">
                    {col.index}
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--forma-fg)]">
                    {col.title}
                  </span>
                </div>
                <span className="forma-tabular text-[11px] font-bold text-[var(--forma-accent)]">
                  {String(colCards.length).padStart(2, "0")}
                </span>
              </div>

              <div className="flex flex-col gap-2.5 p-2.5">
                {colCards.length === 0 ? (
                  <div className="forma-mono border border-dashed border-[var(--forma-border-subtle)] py-6 text-center text-[11px] uppercase text-[var(--forma-muted)]">
                    EMPTY LANE
                  </div>
                ) : (
                  colCards.map((card) => (
                    <div
                      key={card.id}
                      className="forma-frame flex flex-col gap-2 bg-[var(--forma-surface)] p-3"
                    >
                      <div className="forma-mono flex items-center justify-between text-[11px]">
                        <span className="font-bold text-[var(--forma-accent)]">
                          {card.code}
                        </span>
                        <span className="border border-[var(--forma-border-subtle)] px-1.5 py-0.5 font-semibold text-[var(--forma-muted)]">
                          {card.tag}
                        </span>
                      </div>
                      <p className="text-xs font-semibold leading-snug text-[var(--forma-fg)]">
                        {card.title}
                      </p>
                      <div className="flex items-center justify-end gap-1 pt-1 border-t border-[var(--forma-border-subtle)]">
                        <button
                          type="button"
                          disabled={colIdx === 0}
                          aria-label={`Move ${card.code} left`}
                          onClick={() => moveCard(card.id, -1)}
                          className="forma-interactive forma-mono px-2 py-0.5 text-[11px] font-bold bg-[var(--forma-surface-alt)] disabled:opacity-30"
                        >
                          ←
                        </button>
                        <button
                          type="button"
                          disabled={colIdx === columns.length - 1}
                          aria-label={`Move ${card.code} right`}
                          onClick={() => moveCard(card.id, 1)}
                          className="forma-interactive forma-mono px-2 py-0.5 text-[11px] font-bold bg-[var(--forma-surface-alt)] disabled:opacity-30"
                        >
                          →
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
