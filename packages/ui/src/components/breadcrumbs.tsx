/**
 * @registry
 * name="breadcrumbs"
 * type="ui"
 * title="Breadcrumbs"
 * description="Indexed Swiss path trail with monospace slash delimiters."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import { cn } from "../lib/cn";

export interface BreadcrumbItem {
  label: string;
  href?: string;
  onClick?: () => void;
}

export interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumbs({ items, className }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className={cn("forma-mono text-xs", className)}>
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
              {idx > 0 ? (
                <span aria-hidden="true" className="text-[var(--forma-muted)]">
                  /
                </span>
              ) : null}
              {isLast ? (
                <span className="font-bold uppercase tracking-[0.06em] text-[var(--forma-fg)]">
                  {item.label}
                </span>
              ) : item.href ? (
                <a
                  href={item.href}
                  onClick={item.onClick}
                  className="uppercase tracking-[0.06em] text-[var(--forma-muted)] hover:text-[var(--forma-accent)]"
                >
                  {item.label}
                </a>
              ) : (
                <button
                  type="button"
                  onClick={item.onClick}
                  className="uppercase tracking-[0.06em] text-[var(--forma-muted)] hover:text-[var(--forma-accent)] cursor-pointer"
                >
                  {item.label}
                </button>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
