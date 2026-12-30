/**
 * @registry
 * name="index-table"
 * type="block"
 * title="IndexTable"
 * description="High-density Swiss/TUI sortable data table with fixed zero-padded index rail, tabular numeric alignment, live filter, and J/K keyboard row navigation."
 * dependencies=""
 * registryDependencies="forma-provider, kbd"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { Kbd } from "../components/kbd";

export interface IndexTableColumn<T> {
  key: string;
  header: string;
  align?: "left" | "right";
  sortable?: boolean;
  render?: (row: T, index: number) => React.ReactNode;
}

export interface IndexTableProps<T extends Record<string, unknown>> {
  columns: IndexTableColumn<T>[];
  rows: T[];
  rowKey: (row: T, index: number) => string;
  title?: string;
  searchable?: boolean;
  onRowSelect?: (row: T, index: number) => void;
  className?: string;
}

export function IndexTable<T extends Record<string, unknown>>({
  columns,
  rows,
  rowKey,
  title,
  searchable = true,
  onRowSelect,
  className,
}: IndexTableProps<T>) {
  const [filter, setFilter] = React.useState("");
  const [sortKey, setSortKey] = React.useState<string | null>(null);
  const [sortAsc, setSortAsc] = React.useState(true);
  const [selectedIdx, setSelectedIdx] = React.useState(0);

  const processed = React.useMemo(() => {
    const q = filter.trim().toLowerCase();
    const list = q
      ? rows.filter((row) =>
          Object.values(row).some((val) =>
            String(val ?? "")
              .toLowerCase()
              .includes(q),
          ),
        )
      : [...rows];

    if (sortKey) {
      list.sort((a, b) => {
        const av = a[sortKey];
        const bv = b[sortKey];
        const cmp =
          typeof av === "number" && typeof bv === "number"
            ? av - bv
            : String(av ?? "").localeCompare(String(bv ?? ""));
        return sortAsc ? cmp : -cmp;
      });
    }
    return list;
  }, [rows, filter, sortKey, sortAsc]);

  const handleSort = (key: string) => {
    if (sortKey === key) {
      setSortAsc((prev) => !prev);
    } else {
      setSortKey(key);
      setSortAsc(true);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "j" || e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIdx((i) => Math.min(processed.length - 1, i + 1));
    } else if (e.key === "k" || e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIdx((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter" && processed[selectedIdx]) {
      onRowSelect?.(processed[selectedIdx], selectedIdx);
    }
  };

  return (
    <div
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className={cn(
        "forma-frame overflow-hidden bg-[var(--forma-surface)] outline-none focus-visible:outline-2 focus-visible:outline-[var(--forma-accent)]",
        className,
      )}
    >
      {title || searchable ? (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--forma-border)] bg-[var(--forma-surface-alt)] px-3 py-2">
          <div className="flex items-center gap-2">
            {title ? (
              <span className="forma-mono text-xs font-bold uppercase tracking-[0.1em] text-[var(--forma-fg)]">
                {title}
              </span>
            ) : null}
            <span className="forma-mono text-[11px] text-[var(--forma-muted)]">
              [{processed.length}/{rows.length}]
            </span>
          </div>
          <div className="flex items-center gap-2">
            {searchable ? (
              <input
                value={filter}
                onChange={(e) => {
                  setFilter(e.target.value);
                  setSelectedIdx(0);
                }}
                placeholder="Filter…"
                aria-label="Filter table rows"
                className="forma-inset forma-mono h-8 w-40 px-2 text-base sm:text-sm text-[var(--forma-fg)] placeholder:text-[var(--forma-muted)]"
              />
            ) : null}
            <span className="hidden sm:inline-flex items-center gap-1 forma-mono text-[11px] text-[var(--forma-muted)]">
              <Kbd>J/K</Kbd>
            </span>
          </div>
        </div>
      ) : null}

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-[var(--forma-border)] bg-[var(--forma-surface-alt)] forma-mono text-[11px] uppercase tracking-[0.12em] text-[var(--forma-muted)]">
              <th className="w-10 px-3 py-2 font-bold">#</th>
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={cn(
                    "px-3 py-2 font-bold whitespace-nowrap",
                    col.align === "right" && "text-right",
                  )}
                >
                  {col.sortable !== false ? (
                    <button
                      type="button"
                      onClick={() => handleSort(col.key)}
                      className="inline-flex items-center gap-1 uppercase hover:text-[var(--forma-fg)] cursor-pointer"
                    >
                      {col.header}
                      {sortKey === col.key ? (sortAsc ? "▲" : "▼") : ""}
                    </button>
                  ) : (
                    col.header
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--forma-border-subtle)] forma-tabular">
            {processed.map((row, idx) => {
              const selected = idx === selectedIdx;
              return (
                <tr
                  key={rowKey(row, idx)}
                  onClick={() => {
                    setSelectedIdx(idx);
                    onRowSelect?.(row, idx);
                  }}
                  className={cn(
                    "cursor-pointer transition-colors",
                    selected
                      ? "bg-[var(--forma-accent)] text-[var(--forma-accent-fg)]"
                      : "hover:bg-[var(--forma-surface-alt)] text-[var(--forma-fg)]",
                  )}
                >
                  <td className="forma-mono px-3 py-2 font-bold opacity-75">
                    {String(idx + 1).padStart(2, "0")}
                  </td>
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className={cn(
                        "px-3 py-2 whitespace-nowrap",
                        col.align === "right" && "text-right forma-mono",
                      )}
                    >
                      {col.render
                        ? col.render(row, idx)
                        : String(row[col.key] ?? "")}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
