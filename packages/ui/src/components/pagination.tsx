/**
 * @registry
 * name="pagination"
 * type="ui"
 * title="Pagination"
 * description="Tabular Swiss index pagination control."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import { cn } from "../lib/cn";

export interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export function Pagination({
  page,
  totalPages,
  onPageChange,
  className,
}: PaginationProps) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav
      aria-label="Pagination"
      className={cn("inline-flex items-center gap-1 forma-mono", className)}
    >
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => onPageChange(Math.max(1, page - 1))}
        className="forma-interactive h-8 px-2.5 text-xs font-semibold bg-[var(--forma-surface)] text-[var(--forma-fg)] disabled:opacity-40"
      >
        PREV
      </button>
      {pages.map((p) => (
        <button
          key={p}
          type="button"
          aria-current={p === page ? "page" : undefined}
          onClick={() => onPageChange(p)}
          className={cn(
            "forma-interactive h-8 w-8 text-xs font-bold",
            p === page
              ? "bg-[var(--forma-accent)] text-[var(--forma-accent-fg)]"
              : "bg-[var(--forma-surface)] text-[var(--forma-fg)] hover:bg-[var(--forma-surface-alt)]",
          )}
        >
          {String(p).padStart(2, "0")}
        </button>
      ))}
      <button
        type="button"
        disabled={page >= totalPages}
        onClick={() => onPageChange(Math.min(totalPages, page + 1))}
        className="forma-interactive h-8 px-2.5 text-xs font-semibold bg-[var(--forma-surface)] text-[var(--forma-fg)] disabled:opacity-40"
      >
        NEXT
      </button>
    </nav>
  );
}
