import * as React from "react";
import {
  Button,
  EmptyState,
  Input,
  SegmentedControl,
  TooltipProvider,
} from "@trungtien-org/forma-ui";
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
  onOpenDoc?: (slug: string) => void;
  getDocHref?: (slug: string) => string;
}

const SEARCH_ALIASES: Record<string, string[]> = {
  button: ["btn", "cta", "action", "submit", "nút"],
  dialog: ["modal", "popup", "hộp thoại"],
  "alert-dialog": ["confirm", "modal", "xác nhận"],
  toast: ["snackbar", "notification", "thông báo"],
  input: ["textfield", "textbox", "ô nhập"],
  select: ["dropdown", "picker", "chọn"],
  switch: ["toggle", "công tắc"],
  "split-flap-board": ["flap", "solari", "vestaboard", "departure", "airport", "bảng lật"],
  "swiss-railway-clock": ["clock", "sbb", "watch", "time", "đồng hồ"],
  "swiss-grid-system": ["grid", "raster", "12-col", "lưới"],
  "swiss-poster-composer": ["poster", "din", "áp phích"],
  "type-scale": ["typography", "font", "scale", "ratio", "thang chữ", "cỡ chữ"],
  "layout-ruler": ["ruler", "caliper", "column", "thước đo", "lưới"],
  "kinetic-headline": ["headline", "marquee", "chữ động"],
  "interactive-terminal": ["terminal", "cli", "shell", "console"],
  "command-palette-tui": ["cmdk", "palette", "spotlight", "bảng lệnh"],
  "data-table": ["table", "grid", "bảng"],
};

function scoreItem(item: ShowcaseItem, rawQuery: string): number {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return 1;

  const slug = item.slug.toLowerCase();
  const title = item.title.toLowerCase();
  const cat = item.category.toLowerCase();
  const catEn = CATEGORY_LABELS[item.category].en.toLowerCase();
  const catVi = CATEGORY_LABELS[item.category].vi.toLowerCase();
  const descEn = item.descriptionEn.toLowerCase();
  const descVi = item.descriptionVi.toLowerCase();
  const aliases = SEARCH_ALIASES[item.slug] ?? [];

  // 1. Exact slug or title match
  if (slug === q || title === q) return 1000;
  // 2. Prefix match on slug or title
  if (slug.startsWith(q) || title.startsWith(q)) return 800;
  // 3. Word-boundary / substring match on slug or title
  if (slug.includes(q) || title.includes(q)) return 600;
  // 4. Curated alias match
  if (aliases.some((a) => a === q)) return 500;
  if (aliases.some((a) => a.includes(q) || q.includes(a))) return 420;
  // 5. Category match
  if (cat.includes(q) || catEn.includes(q) || catVi.includes(q)) return 260;
  // 6. Description match
  if (descEn.includes(q) || descVi.includes(q)) return 120;

  return 0;
}

export function CatalogExplorer({
  locale,
  scope: initialScope,
  title,
  subtitle,
  onOpenDoc,
  getDocHref,
}: CatalogExplorerProps) {
  const [scope, setScope] = React.useState<"ui" | "blocks" | "all">(initialScope);
  const [category, setCategory] = React.useState<ShowcaseCategory | "all">("all");
  const [query, setQuery] = React.useState("");
  const [viewMode, setViewMode] = React.useState<"specimen" | "index">("specimen");

  React.useEffect(() => {
    setScope(initialScope);
    setCategory("all");
  }, [initialScope]);

  const counts = React.useMemo(() => {
    const foundation = ALL_SHOWCASE_ITEMS.filter((i) => i.category === "foundation").length;
    const baseUi = ALL_SHOWCASE_ITEMS.filter(
      (i) => i.kind === "ui" && i.category !== "foundation",
    ).length;
    const templates = ALL_SHOWCASE_ITEMS.filter((i) => i.category === "templates").length;
    const blocks = ALL_SHOWCASE_ITEMS.filter(
      (i) => i.kind === "block" && i.category !== "templates",
    ).length;
    return {
      total: ALL_SHOWCASE_ITEMS.length,
      foundation,
      baseUi,
      blocks,
      templates,
    };
  }, []);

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
    const q = query.trim();
    const list = pool.filter((item) => {
      if (category !== "all" && item.category !== category) return false;
      return true;
    });
    if (!q) return list;

    return list
      .map((item, idx) => ({ item, score: scoreItem(item, q), idx }))
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score || a.idx - b.idx)
      .map((entry) => entry.item);
  }, [pool, category, query]);

  const hasActiveFilters = query.trim().length > 0 || category !== "all";

  return (
    <TooltipProvider>
      <div className="flex flex-col gap-8">
        {/* Editorial Specimen Index Header */}
        <header className="forma-section-head border-b border-[var(--forma-border-subtle)] pb-6">
          <div className="forma-mono text-xs text-[var(--forma-muted)]">
            {locale === "vi"
              ? `${counts.total} mục registry · ${counts.foundation} nền tảng · ${counts.baseUi} Base UI · ${counts.blocks} khối · ${counts.templates} mẫu ứng dụng`
              : `${counts.total} registry items · ${counts.foundation} foundation · ${counts.baseUi} Base UI · ${counts.blocks} blocks · ${counts.templates} templates`}
          </div>
          <h1 className="forma-display text-3xl sm:text-4xl font-bold text-[var(--forma-fg)] m-0">
            {title}
          </h1>
          <p className="forma-docs-prose max-w-3xl text-sm sm:text-base text-[var(--forma-muted)] m-0">
            {subtitle}
          </p>
        </header>

        {/* Clean Filter & Ranked Search Bar */}
        <div className="flex flex-col gap-4 border-b border-[var(--forma-border-subtle)] pb-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <SegmentedControl
                size="sm"
                ariaLabel={locale === "vi" ? "Phạm vi danh mục" : "Catalog scope"}
                value={scope}
                onValueChange={(next) => {
                  setScope(next);
                  setCategory("all");
                }}
                options={[
                  {
                    value: "all",
                    label: locale === "vi" ? "Tất cả" : "All",
                    count: counts.total,
                  },
                  {
                    value: "ui",
                    label: "Base UI",
                    count: SHOWCASE_UI_ITEMS.length,
                  },
                  {
                    value: "blocks",
                    label: locale === "vi" ? "Khối" : "Blocks",
                    count: SHOWCASE_BLOCK_ITEMS.length,
                  },
                ]}
              />

              <SegmentedControl
                size="sm"
                ariaLabel={locale === "vi" ? "Kiểu hiển thị" : "Display mode"}
                value={viewMode}
                onValueChange={setViewMode}
                options={[
                  { value: "specimen", label: locale === "vi" ? "Mẫu trực tiếp" : "Specimens" },
                  { value: "index", label: locale === "vi" ? "Mục lục nhanh" : "Index" },
                ]}
              />
            </div>

            {/* Instant Ranked Search */}
            <div className="flex items-center gap-2 w-full sm:w-auto sm:min-w-[300px]">
              <div className="relative flex-1">
                <Input
                  type="search"
                  aria-label={
                    locale === "vi"
                      ? "Tìm kiếm thành phần hoặc khối"
                      : "Search components or blocks"
                  }
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={
                    locale === "vi"
                      ? "Tìm theo tên (vd: button, clock, scale)…"
                      : "Search by name (e.g. button, clock, scale)…"
                  }
                />
              </div>
              <span className="forma-mono forma-tabular shrink-0 text-xs text-[var(--forma-muted)]">
                {filtered.length}/{pool.length}
              </span>
              {hasActiveFilters ? (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setCategory("all");
                  }}
                  className="cursor-pointer text-xs font-semibold text-[var(--forma-accent)] hover:underline shrink-0"
                >
                  {locale === "vi" ? "Xóa lọc" : "Reset"}
                </button>
              ) : null}
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setCategory("all")}
              aria-pressed={category === "all"}
              className={
                category === "all"
                  ? "forma-touch-target cursor-pointer border border-[var(--forma-border)] bg-[var(--forma-fg)] px-2.5 py-1 text-xs font-semibold text-[var(--forma-bg)]"
                  : "forma-touch-target cursor-pointer border border-[var(--forma-border-subtle)] bg-[var(--forma-surface)] px-2.5 py-1 text-xs font-medium text-[var(--forma-fg)] hover:border-[var(--forma-border)]"
              }
            >
              {locale === "vi" ? `Tất cả (${pool.length})` : `All (${pool.length})`}
            </button>
            {categories.map((cat) => {
              const count = pool.filter((i) => i.category === cat).length;
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  aria-pressed={active}
                  className={
                    active
                      ? "forma-touch-target cursor-pointer border border-[var(--forma-border)] bg-[var(--forma-fg)] px-2.5 py-1 text-xs font-semibold text-[var(--forma-bg)]"
                      : "forma-touch-target cursor-pointer border border-[var(--forma-border-subtle)] bg-[var(--forma-surface)] px-2.5 py-1 text-xs font-medium text-[var(--forma-fg)] hover:border-[var(--forma-border)]"
                  }
                >
                  {CATEGORY_LABELS[cat][locale]} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Results */}
        {filtered.length === 0 ? (
          <EmptyState
            index="00 / EMPTY"
            title={
              locale === "vi"
                ? `Không tìm thấy mục nào khớp "${query}".`
                : `No registry items match "${query}".`
            }
            description={
              locale === "vi"
                ? `Xóa từ khóa tìm kiếm hoặc chuyển sang Tất cả để duyệt toàn bộ ${counts.total} mục registry.`
                : `Clear your search query or switch to All to browse all ${counts.total} registry items.`
            }
            action={
              <Button
                size="sm"
                variant="primary"
                onClick={() => {
                  setQuery("");
                  setCategory("all");
                  setScope("all");
                }}
              >
                {locale === "vi" ? "Đặt lại bộ lọc" : "Reset filters"}
              </Button>
            }
          />
        ) : viewMode === "index" ? (
          /* Swiss Type Specimen Index Table View */
          <div className="border-t border-[var(--forma-border)] divide-y divide-[var(--forma-border-subtle)]">
            {filtered.map((item, idx) => (
              <div
                key={item.slug}
                className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-baseline py-3.5 px-2 hover:bg-[var(--forma-surface)] transition-colors"
              >
                <div className="md:col-span-4 flex items-baseline gap-3 min-w-0">
                  <span className="forma-mono forma-tabular text-xs text-[var(--forma-muted)] shrink-0">
                    {String(idx + 1).padStart(3, "0")}
                  </span>
                  <a
                    href={getDocHref?.(item.slug) ?? `#item-${item.slug}`}
                    onClick={(e) => {
                      if (onOpenDoc) {
                        e.preventDefault();
                        onOpenDoc(item.slug);
                      }
                    }}
                    className="forma-display text-base font-bold text-[var(--forma-fg)] hover:text-[var(--forma-accent)] hover:underline truncate"
                  >
                    {item.title}
                  </a>
                </div>
                <div className="md:col-span-2 forma-mono text-xs text-[var(--forma-muted)]">
                  {CATEGORY_LABELS[item.category][locale]}
                </div>
                <div className="md:col-span-5 text-sm text-[var(--forma-muted)] leading-snug">
                  {locale === "vi" ? item.descriptionVi : item.descriptionEn}
                </div>
                <div className="md:col-span-1 md:text-right">
                  <a
                    href={getDocHref?.(item.slug) ?? `#item-${item.slug}`}
                    onClick={(e) => {
                      if (onOpenDoc) {
                        e.preventDefault();
                        onOpenDoc(item.slug);
                      }
                    }}
                    className="forma-mono text-xs font-semibold text-[var(--forma-accent)] hover:underline"
                  >
                    {locale === "vi" ? "Xem →" : "Docs →"}
                  </a>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Airy Type Specimen Preview Grid */
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {filtered.map((item, idx) => (
              <ShowcaseCard
                key={item.slug}
                item={item}
                index={idx}
                locale={locale}
                onOpenDoc={onOpenDoc}
                docHref={getDocHref?.(item.slug)}
              />
            ))}
          </div>
        )}
      </div>
    </TooltipProvider>
  );
}
