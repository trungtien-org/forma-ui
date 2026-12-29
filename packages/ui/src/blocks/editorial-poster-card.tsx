/**
 * @registry
 * name="editorial-poster-card"
 * type="block"
 * title="EditorialPosterCard"
 * description="Asymmetric Swiss/Exhibition poster card with oversized issue numeral, vertical coordinate strip, and geometric specimen block."
 * dependencies=""
 * registryDependencies="forma-provider, badge"
 */
import { cn } from "../lib/cn";
import { Badge } from "../components/badge";

export interface EditorialPosterCardProps {
  issue: string;
  category: string;
  title: string;
  subtitle: string;
  date: string;
  location: string;
  accentColor?: string;
  onAction?: () => void;
  actionLabel?: string;
  className?: string;
}

export function EditorialPosterCard({
  issue,
  category,
  title,
  subtitle,
  date,
  location,
  accentColor,
  onAction,
  actionLabel = "INSPECT SPECIMEN →",
  className,
}: EditorialPosterCardProps) {
  return (
    <article
      className={cn(
        "forma-frame group relative flex flex-col justify-between overflow-hidden bg-[var(--forma-surface)]",
        className,
      )}
    >
      <div
        className="h-2.5 w-full"
        style={{ backgroundColor: accentColor ?? "var(--forma-accent)" }}
      />
      <div className="flex flex-1 flex-col justify-between gap-6 p-5">
        <div className="flex items-start justify-between gap-4">
          <Badge variant="outline">{category}</Badge>
          <span className="forma-display text-5xl font-bold leading-none tracking-[-0.05em] text-[var(--forma-fg)] opacity-20 group-hover:opacity-100 group-hover:text-[var(--forma-accent)] transition-[transform,opacity,background-color,color,border-color,box-shadow]">
            {issue}
          </span>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="forma-display text-2xl sm:text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-[var(--forma-fg)]">
            {title}
          </h3>
          <p className="text-sm text-[var(--forma-muted)] leading-relaxed">
            {subtitle}
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-[var(--forma-border-subtle)] pt-3 forma-mono text-[11px] uppercase tracking-[0.08em] text-[var(--forma-muted)]">
          <span>{date}</span>
          <span>{location}</span>
        </div>
      </div>

      {onAction ? (
        <button
          type="button"
          onClick={onAction}
          className="forma-mono flex w-full cursor-pointer items-center justify-between border-t border-[var(--forma-border)] bg-[var(--forma-surface-alt)] px-5 py-3 text-xs font-bold uppercase tracking-[0.1em] text-[var(--forma-fg)] hover:bg-[var(--forma-fg)] hover:text-[var(--forma-bg)] transition-colors"
        >
          <span>{actionLabel}</span>
          <span>↗</span>
        </button>
      ) : null}
    </article>
  );
}
