import * as React from "react";
import { Badge, Input, TooltipProvider } from "forma-ui";
import type { Locale } from "../i18n";
import {
  ALL_SHOWCASE_ITEMS,
  BLOCK_CATEGORIES,
  CATEGORY_LABELS,
  SHOWCASE_BLOCK_ITEMS,
  SHOWCASE_UI_ITEMS,
  UI_CATEGORIES,
  type ShowcaseCategory,
  type ShowcaseItem,
} from "../data/showcase-catalog";
import { ShowcaseCard } from "./ShowcaseCard";

interface CatalogExplorerProps {
  locale: Locale;
  scope: "ui" | "blocks" | "all";
  title: string;
  subtitle: string;
}

export function CatalogExplorer({
  locale,
  scope: initialScope,
  title,
  subtitle,
}: CatalogExplorerProps) {
  const [scope, setScope] = React.useState<"ui" | "blocks" | "all">(initialScope);
  const [category, setCategory] = React.useState<ShowcaseCategory | "all">("all");
  const [query, setQuery] = React.useState("");

  React.useEffect(() => {
    setScope(initialScope);
    setCategory("all");
  }, [initialScope]);

  const pool: ShowcaseItem[] = React.useMemo(() => {
    if (scope === "ui") return SHOWCASE_UI_ITEMS;
    if (scope === "blocks") return SHOWCASE_BLOCK_ITEMS;
    return ALL_SHOWCASE_ITEMS;
  }, [scope]);

  const categories: ShowcaseCategory[] = React.useMemo(() => {
    if (scope === "ui") return UI_CATEGORIES;
    if (scope === "blocks") return BLOCK_CATEGORIES;
    return [...UI_CATEGORIES, ...BLOCK_CATEGORIES];
  }, [scope]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return pool.filter((item) => {
      if (category !== "all" && item.category !== category) return false;
      if (!q) return true;
      return (
        item.slug.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.descriptionEn.toLowerCase().includes(q) ||
        item.descriptionVi.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [pool, category, query]);

  const totalAll = ALL_SHOWCASE_ITEMS.length;

  return (
    <TooltipProvider>
      <div className="flex flex-col gap-6">
        {/* Header */}
        <div className="flex flex-col gap-3 border-b border-[var(--forma-border)] pb-5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="accent" dot>
              {totalAll} / {totalAll} ITEMS LIVE
            </Badge>
            <Badge variant="secondary">
              {SHOWCASE_UI_ITEMS.length} BASE UI &amp; CORE
            </Badge>
            <Badge variant="outline">
              {SHOWCASE_BLOCK_ITEMS.length} BLOCKS &amp; TEMPLATES
            </Badge>
          </div>
          <h1 className="forma-display text-3xl sm:text-4xl font-bold text-[var(--forma-fg)]">
            {title}
          </h1>
          <p className="max-w-3xl text-sm text-[var(--forma-muted)]">
            {subtitle}
          </p>
        </div>

        {/* Sticky Filter & Search Toolbar */}
        <div className="forma-frame flex flex-col gap-3 bg-[var(--forma-surface)] p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Scope switcher */}
            <div className="inline-flex flex-wrap border border-[var(--forma-border)] divide-x divide-[var(--forma-border)]">
              {(
                [
                  {
                    id: "all",
                    label:
                      locale === "vi"
                        ? `Tất cả (${totalAll})`
                        : `All (${totalAll})`,
                  },
                  {
                    id: "ui",
                    label:
                      locale === "vi"
                        ? `Base UI (${SHOWCASE_UI_ITEMS.length})`
                        : `Base UI (${SHOWCASE_UI_ITEMS.length})`,
                  },
                  {
                    id: "blocks",
                    label:
                      locale === "vi"
                        ? `Blocks (${SHOWCASE_BLOCK_ITEMS.length})`
                        : `Blocks (${SHOWCASE_BLOCK_ITEMS.length})`,
                  },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setScope(tab.id);
                    setCategory("all");
                  }}
                  className={
                    scope === tab.id
                      ? "forma-mono cursor-pointer bg-[var(--forma-fg)] px-3 py-1.5 text-xs font-bold uppercase text-[var(--forma-bg)]"
                      : "forma-mono cursor-pointer bg-[var(--forma-surface)] px-3 py-1.5 text-xs font-bold uppercase text-[var(--forma-fg)] hover:bg-[var(--forma-surface-alt)]"
                  }
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Instant Search */}
            <div className="flex items-center gap-2 w-full sm:w-auto sm:min-w-[300px]">
              <Input
                type="search"
                aria-label={
                  locale === "vi"
                    ? "Tìm kiếm component hoặc block"
                    : "Search components or blocks"
                }
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  locale === "vi"
                    ? "Tìm theo tên, slug (vd: kanban, otp, clock)…"
                    : "Filter by name or slug (e.g. kanban, otp, clock)…"
                }
              />
              <span className="forma-mono forma-tabular shrink-0 border border-[var(--forma-border)] bg-[var(--forma-surface-alt)] px-2.5 py-2 text-xs font-bold text-[var(--forma-fg)]">
                {filtered.length}/{pool.length}
              </span>
            </div>
          </div>

          {/* Category Chips */}
          <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[var(--forma-border-subtle)]">
            <button
              type="button"
              onClick={() => setCategory("all")}
              className={
                category === "all"
                  ? "forma-mono cursor-pointer border border-[var(--forma-border)] bg-[var(--forma-accent)] px-2.5 py-1 text-[10px] font-bold uppercase text-[var(--forma-accent-fg)]"
                  : "forma-mono cursor-pointer border border-[var(--forma-border-subtle)] bg-[var(--forma-surface-alt)] px-2.5 py-1 text-[10px] font-bold uppercase text-[var(--forma-fg)] hover:border-[var(--forma-border)]"
              }
            >
              {locale === "vi" ? `TẤT CẢ (${pool.length})` : `ALL (${pool.length})`}
            </button>
            {categories.map((cat) => {
              const count = pool.filter((i) => i.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={
                    category === cat
                      ? "forma-mono cursor-pointer border border-[var(--forma-border)] bg-[var(--forma-accent)] px-2.5 py-1 text-[10px] font-bold uppercase text-[var(--forma-accent-fg)]"
                      : "forma-mono cursor-pointer border border-[var(--forma-border-subtle)] bg-[var(--forma-surface-alt)] px-2.5 py-1 text-[10px] font-bold uppercase text-[var(--forma-fg)] hover:border-[var(--forma-border)]"
                  }
                >
                  {CATEGORY_LABELS[cat][locale]} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Grid */}
        {filtered.length === 0 ? (
          <div className="forma-frame forma-mono p-10 text-center text-sm text-[var(--forma-muted)]">
            {locale === "vi"
              ? `Không tìm thấy mục nào khớp "${query}".`
              : `No registry items match "${query}".`}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            {filtered.map((item, idx) => (
              <ShowcaseCard
                key={item.slug}
                item={item}
                index={idx}
                locale={locale}
              />
            ))}
          </div>
        )}
      </div>
    </TooltipProvider>
  );
}
