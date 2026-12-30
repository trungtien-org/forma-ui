/**
 * @registry
 * name="data-table"
 * type="block"
 * title="DataTable"
 * description="High-density Swiss/TUI data grid with live search, column sorting, multi-row selection, pagination, and J/K keyboard focus."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";

export interface DataTableColumn<T> {
  key: keyof T & string;
  header: string;
  sortable?: boolean;
  align?: "left" | "right" | "center";
  render?: (row: T) => React.ReactNode;
}

export interface DataTableProps<T extends Record<string, unknown>> {
  title?: string;
  columns: DataTableColumn<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  pageSize?: number;
  selectable?: boolean;
  searchable?: boolean;
  className?: string;
}

export function DataTable<T extends Record<string, unknown>>({
  title = "DATA MATRIX",
  columns,
  rows,
  rowKey,
  pageSize = 5,
  selectable = true,
  searchable = true,
  className,
}: DataTableProps<T>) {
  const { playSound } = useForma();
  const [query, setQuery] = React.useState("");
  const [sortKey, setSortKey] = React.useState<string | null>(null);
  const [sortDir, setSortDir] = React.useState<"asc" | "desc">("asc");
  const [selected, setSelected] = React.useState<Set<string>>(() => new Set());
  const [page, setPage] = React.useState(1);
  const [focusIdx, setFocusIdx] = React.useState(0);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    const base = !q
      ? rows
      : rows.filter((r) =>
          columns.some((c) =>
            String(r[c.key] ?? "")
              .toLowerCase()
              .includes(q),
          ),
        );
    if (!sortKey) return base;
    return [...base].sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      if (typeof av === "number" && typeof bv === "number") {
        return sortDir === "asc" ? av - bv : bv - av;
      }
      return sortDir === "asc"
        ? String(av ?? "").localeCompare(String(bv ?? ""))
        : String(bv ?? "").localeCompare(String(av ?? ""));
    });
  }, [rows, columns, query, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const slice = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  const toggleSort = (key: string) => {
    playSound("keyClick");
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  const toggleRow = (id: string) => {
    playSound("keyClick");
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const allOnPageSelected =
    slice.length > 0 && slice.every((r) => selected.has(rowKey(r)));

  const toggleAllPage = () => {
    playSound("keyClick");
    setSelected((prev) => {
      const next = new Set(prev);
      if (allOnPageSelected) {
        slice.forEach((r) => next.delete(rowKey(r)));
      } else {
        slice.forEach((r) => next.add(rowKey(r)));
      }
      return next;
    });
  };

  return (
    <div
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.target instanceof HTMLInputElement) return;
        if (e.key === "j" || e.key === "ArrowDown") {
          e.preventDefault();
          setFocusIdx((i) => Math.min(i + 1, Math.max(slice.length - 1, 0)));
        } else if (e.key === "k" || e.key === "ArrowUp") {
          e.preventDefault();
          setFocusIdx((i) => Math.max(i - 1, 0));
        } else if (e.key === " " && slice[focusIdx] && selectable) {
          e.preventDefault();
          toggleRow(rowKey(slice[focusIdx]));
        }
      }}
      className={cn(
        "forma-frame flex flex-col bg-[var(--forma-surface)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--forma-accent)]",
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--forma-border)] bg-[var(--forma-surface-alt)] px-3 py-2">
        <div className="forma-mono flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em]">
          <span>{title}</span>
          <span className="border border-[var(--forma-border)] bg-[var(--forma-surface)] px-1.5 py-0.5 text-[11px] forma-tabular">
            {filtered.length} ROWS
          </span>
          {selected.size > 0 ? (
            <span className="bg-[var(--forma-accent)] px-1.5 py-0.5 text-[11px] text-[var(--forma-accent-fg)]">
              {selected.size} SEL
            </span>
          ) : null}
        </div>
        {searchable ? (
          <input
            type="search"
            aria-label="Search data table"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Filter rows… [J/K nav]"
            className="forma-inset forma-mono h-8 sm:h-7 w-48 bg-[var(--forma-surface)] px-2 text-base sm:text-sm text-[var(--forma-fg)] placeholder:text-[var(--forma-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--forma-focus-ring)]"
          />
        ) : null}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-[var(--forma-border)] bg-[var(--forma-surface-alt)]/60">
              {selectable ? (
                <th className="w-9 px-3 py-2">
                  <input
                    type="checkbox"
                    aria-label="Select all visible rows"
                    checked={allOnPageSelected}
                    onChange={toggleAllPage}
                    className="accent-[var(--forma-accent)] cursor-pointer"
                  />
                </th>
              ) : null}
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={cn(
                    "forma-mono px-3 py-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--forma-muted)]",
                    col.align === "right" && "text-right",
                    col.align === "center" && "text-center",
                  )}
                >
                  {col.sortable !== false ? (
                    <button
                      type="button"
                      onClick={() => toggleSort(col.key)}
                      className="cursor-pointer inline-flex items-center gap-1 hover:text-[var(--forma-fg)]"
                    >
                      <span>{col.header}</span>
                      <span className="text-[var(--forma-accent)]">
                        {sortKey === col.key ? (sortDir === "asc" ? "▲" : "▼") : "⇅"}
                      </span>
                    </button>
                  ) : (
                    col.header
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--forma-border-subtle)]">
            {slice.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length + (selectable ? 1 : 0)}
                  className="forma-mono py-6 text-center text-xs text-[var(--forma-muted)]"
                >
                  NO RECORDS MATCHING &ldquo;{query}&rdquo;
                </td>
              </tr>
            ) : (
              slice.map((row, idx) => {
                const id = rowKey(row);
                const isSel = selected.has(id);
                const isFocused = idx === focusIdx;
                return (
                  <tr
                    key={id}
                    onClick={() => setFocusIdx(idx)}
                    className={cn(
                      "transition-colors",
                      isSel
                        ? "bg-[var(--forma-accent)]/12"
                        : isFocused
                          ? "bg-[var(--forma-surface-alt)]/80"
                          : "hover:bg-[var(--forma-surface-alt)]/50",
                    )}
                  >
                    {selectable ? (
                      <td className="px-3 py-2">
                        <input
                          type="checkbox"
                          aria-label={`Select row ${id}`}
                          checked={isSel}
                          onChange={() => toggleRow(id)}
                          className="accent-[var(--forma-accent)] cursor-pointer"
                        />
                      </td>
                    ) : null}
                    {columns.map((col) => (
                      <td
                        key={col.key}
                        className={cn(
                          "px-3 py-2 text-[var(--forma-fg)]",
                          col.align === "right" && "text-right forma-mono forma-tabular",
                          col.align === "center" && "text-center",
                        )}
                      >
                        {col.render ? col.render(row) : String(row[col.key] ?? "")}
                      </td>
                    ))}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <div className="forma-mono flex flex-wrap items-center justify-between gap-2 border-t border-[var(--forma-border)] bg-[var(--forma-surface-alt)] px-3 py-1.5 text-[11px] text-[var(--forma-muted)]">
        <span className="forma-tabular">
          PAGE {String(safePage).padStart(2, "0")} / {String(totalPages).padStart(2, "0")} · [J/K] ROW · [SPACE] SELECT
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="forma-interactive bg-[var(--forma-surface)] px-2 py-0.5 text-[11px] font-bold text-[var(--forma-fg)] disabled:opacity-40"
          >
            PREV
          </button>
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="forma-interactive bg-[var(--forma-surface)] px-2 py-0.5 text-[11px] font-bold text-[var(--forma-fg)] disabled:opacity-40"
          >
            NEXT
          </button>
        </div>
      </div>
    </div>
  );
}
