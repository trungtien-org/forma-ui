import * as React from "react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CodeBlock,
  FORMA_THEMES,
  FORMA_THEME_META,
  Kinetic404,
  TooltipProvider,
  useForma,
  type FormaTheme,
} from "@trungtien-org/forma-ui";
import type { Locale, NavSection } from "../i18n";
import {
  ALL_SHOWCASE_ITEMS,
  CATEGORY_LABELS,
} from "../data/showcase-catalog";
import registryIndex from "../../public/r/registry.json";

const REGISTRY_BASE = "https://trungtien-org.github.io/forma-ui/r";

interface RegistryMetaItem {
  name: string;
  type: string;
  title?: string;
  description?: string;
  dependencies?: string[];
  registryDependencies?: string[];
  files?: Array<{ path: string; type: string; target?: string }>;
}

const REGISTRY_MAP = new Map<string, RegistryMetaItem>(
  (registryIndex.items as RegistryMetaItem[]).map((i) => [i.name, i]),
);

function extractDepSlug(dep: string): string {
  const last = dep.split("/").pop() || dep;
  return last.replace(/\.json$/i, "");
}

export interface ComponentDetailPageProps {
  slug: string;
  locale: Locale;
  onNavigateSection: (section: NavSection) => void;
  onNavigateDoc: (slug: string) => void;
  getSectionHref: (section: NavSection) => string;
  getDocHref: (slug: string) => string;
}

export function ComponentDetailPage({
  slug,
  locale,
  onNavigateSection,
  onNavigateDoc,
  getSectionHref,
  getDocHref,
}: ComponentDetailPageProps) {
  const { theme, setTheme, mode, toggleMode } = useForma();
  const [copiedShadcn, setCopiedShadcn] = React.useState(false);

  const itemIndex = ALL_SHOWCASE_ITEMS.findIndex((i) => i.slug === slug);
  const item = itemIndex >= 0 ? ALL_SHOWCASE_ITEMS[itemIndex] : null;
  const regMeta = REGISTRY_MAP.get(slug);

  if (!item) {
    return (
      <div className="max-w-3xl mx-auto">
        <Kinetic404 onGoHome={() => onNavigateSection("overview")} />
      </div>
    );
  }

  const parentSection: NavSection = item.kind === "block" ? "blocks" : "components";
  const prevItem = itemIndex > 0 ? ALL_SHOWCASE_ITEMS[itemIndex - 1] : null;
  const nextItem =
    itemIndex < ALL_SHOWCASE_ITEMS.length - 1
      ? ALL_SHOWCASE_ITEMS[itemIndex + 1]
      : null;

  const shadcnCmd = `npx shadcn@latest add ${REGISTRY_BASE}/${item.slug}.json`;
  const cliCmd = `node packages/cli/dist/index.js add ${item.slug}`;
  const catLabel = CATEGORY_LABELS[item.category][locale];

  const handleCopyShadcn = async () => {
    try {
      await navigator.clipboard?.writeText(shadcnCmd);
    } catch {
      // ignore clipboard errors in headless environments
    }
    setCopiedShadcn(true);
    window.setTimeout(() => setCopiedShadcn(false), 1600);
  };

  return (
    <TooltipProvider>
      <div className="flex flex-col gap-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="forma-mono flex flex-wrap items-center gap-2 text-xs text-[var(--forma-muted)]"
        >
          <a
            href={getSectionHref("overview")}
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection("overview");
            }}
            className="hover:text-[var(--forma-fg)] hover:underline"
          >
            {locale === "vi" ? "Trang chủ" : "Home"}
          </a>
          <span aria-hidden="true">/</span>
          <a
            href={getSectionHref(parentSection)}
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection(parentSection);
            }}
            className="hover:text-[var(--forma-fg)] hover:underline"
          >
            {parentSection === "blocks"
              ? "Blocks"
              : locale === "vi"
                ? "Base UI"
                : "Components"}
          </a>
          <span aria-hidden="true">/</span>
          <span className="font-bold text-[var(--forma-fg)]" aria-current="page">
            {item.title}
          </span>
        </nav>

        {/* Detail Header */}
        <header className="forma-section-head border-b border-[var(--forma-border)] pb-6">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="accent">
              #{String(itemIndex + 1).padStart(3, "0")} / {ALL_SHOWCASE_ITEMS.length}
            </Badge>
            <Badge variant="outline">{catLabel}</Badge>
            <code className="forma-mono text-xs font-semibold text-[var(--forma-muted)]">
              {item.slug}
            </code>
          </div>
          <h1 className="forma-display text-3xl sm:text-5xl font-bold text-[var(--forma-fg)]">
            {item.title}
          </h1>
          <p className="max-w-3xl text-sm sm:text-base text-[var(--forma-muted)] leading-relaxed">
            {locale === "vi" ? item.descriptionVi : item.descriptionEn}
          </p>
        </header>

        {/* Live Interactive Preview Stage */}
        <section className="forma-frame bg-[var(--forma-surface)] flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--forma-border)] bg-[var(--forma-surface-alt)] px-4 py-3">
            <span className="forma-mono text-xs font-bold uppercase tracking-[0.08em] text-[var(--forma-fg)]">
              {locale === "vi"
                ? "TRÌNH XEM TRỰC TIẾP · ĐỔI 5 TRƯỜNG PHÁI"
                : "LIVE INTERACTIVE PREVIEW · TEST 5 MOVEMENTS"}
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              {FORMA_THEMES.map((id: FormaTheme) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTheme(id)}
                  aria-pressed={theme === id}
                  className={
                    theme === id
                      ? "forma-mono cursor-pointer border border-[var(--forma-border)] bg-[var(--forma-accent)] px-2.5 py-1 text-[11px] font-bold uppercase text-[var(--forma-accent-fg)]"
                      : "forma-mono cursor-pointer border border-[var(--forma-border-subtle)] bg-[var(--forma-surface)] px-2.5 py-1 text-[11px] font-bold uppercase text-[var(--forma-fg)] hover:border-[var(--forma-border)]"
                  }
                >
                  {locale === "vi"
                    ? FORMA_THEME_META[id].nameVi
                    : FORMA_THEME_META[id].name}
                </button>
              ))}
              <button
                type="button"
                onClick={toggleMode}
                className="forma-mono cursor-pointer border border-[var(--forma-border)] bg-[var(--forma-fg)] px-2.5 py-1 text-[11px] font-bold uppercase text-[var(--forma-bg)]"
              >
                {mode === "light" ? "DARK" : "LIGHT"}
              </button>
            </div>
          </div>

          <div className="p-5 sm:p-8 bg-[var(--forma-bg)]/50 overflow-x-auto">
            {item.render(locale)}
          </div>
        </section>

        {/* Installation & Usage Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <Card index="01 · INSTALL">
              <CardHeader>
                <CardTitle>
                  {locale === "vi"
                    ? "Cài đặt qua shadcn Registry (Chạy ngay)"
                    : "Install via shadcn Registry (Works Immediately)"}
                </CardTitle>
                <CardDescription>
                  {locale === "vi"
                    ? "Tự động kéo toàn bộ phụ thuộc registry và viết lại alias @/lib/forma/*, @/components/ui/forma/*."
                    : "Automatically resolves full-URL registryDependencies and writes clean @/lib/forma/* and @/components/ui/forma/* imports."}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                <CodeBlock
                  language="bash"
                  filename="shadcn-cli"
                  showLineNumbers={false}
                  code={shadcnCmd}
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Button size="sm" variant="primary" onClick={handleCopyShadcn}>
                    {copiedShadcn
                      ? locale === "vi"
                        ? "✓ ĐÃ SAO CHÉP LỆNH SHADCN"
                        : "✓ COPIED SHADCN COMMAND"
                      : locale === "vi"
                        ? "SAO CHÉP LỆNH SHADCN"
                        : "COPY SHADCN COMMAND"}
                  </Button>
                  <a
                    href={`${REGISTRY_BASE}/${item.slug}.json`}
                    target="_blank"
                    rel="noreferrer"
                    className="forma-mono text-xs font-bold text-[var(--forma-accent)] hover:underline"
                  >
                    {locale === "vi" ? "Xem file Registry JSON ↗" : "Inspect Registry JSON ↗"}
                  </a>
                </div>
                <CodeBlock
                  language="bash"
                  filename="local-cli (from cloned repo)"
                  showLineNumbers={false}
                  code={cliCmd}
                />
              </CardContent>
            </Card>

            <Card index="02 · USAGE">
              <CardHeader>
                <CardTitle>
                  {locale === "vi" ? "Ví dụ mã nguồn JSX" : "JSX Usage Snippet"}
                </CardTitle>
                <CardDescription>
                  {locale === "vi"
                    ? "Mã JSX chuẩn dùng chung cho cả 5 trường phái khi bọc trong <FormaProvider>."
                    : "Identical JSX works across all 5 graphic movements inside <FormaProvider>."}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <CodeBlock
                  language="tsx"
                  filename={`${item.slug}.tsx`}
                  showLineNumbers
                  code={item.jsx}
                />
              </CardContent>
            </Card>
          </div>

          {/* Registry Metadata & API Spec */}
          <aside className="lg:col-span-5 flex flex-col gap-6">
            <Card index="03 · API & REGISTRY">
              <CardHeader>
                <CardTitle>
                  {locale === "vi" ? "Thông số Registry & Phụ thuộc" : "Registry & API Spec"}
                </CardTitle>
                <CardDescription>
                  {locale === "vi"
                    ? "Thông tin sinh tự động từ mã nguồn packages/ui/src."
                    : "Auto-extracted metadata from packages/ui/src registry manifest."}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4 forma-mono text-xs">
                <div className="grid grid-cols-2 gap-2 border-b border-[var(--forma-border-subtle)] pb-3">
                  <div>
                    <div className="text-[11px] text-[var(--forma-muted)]">SLUG</div>
                    <div className="font-bold text-[var(--forma-fg)]">{item.slug}</div>
                  </div>
                  <div>
                    <div className="text-[11px] text-[var(--forma-muted)]">TYPE</div>
                    <div className="font-bold text-[var(--forma-fg)]">
                      {regMeta?.type ?? `registry:${item.kind}`}
                    </div>
                  </div>
                </div>

                <div>
                  <div className="text-[11px] text-[var(--forma-muted)] mb-1.5">
                    NPM DEPENDENCIES
                  </div>
                  {regMeta?.dependencies && regMeta.dependencies.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5">
                      {regMeta.dependencies.map((dep) => (
                        <Badge key={dep} variant="outline">
                          {dep}
                        </Badge>
                      ))}
                    </div>
                  ) : (
                    <span className="text-[var(--forma-muted)]">
                      {locale === "vi" ? "Không phụ thuộc ngoài" : "Zero extra npm deps"}
                    </span>
                  )}
                </div>

                <div>
                  <div className="text-[11px] text-[var(--forma-muted)] mb-1.5">
                    REGISTRY DEPENDENCIES
                  </div>
                  {regMeta?.registryDependencies &&
                  regMeta.registryDependencies.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5">
                      {regMeta.registryDependencies.map((depUrl) => {
                        const depSlug = extractDepSlug(depUrl);
                        return (
                          <a
                            key={depUrl}
                            href={getDocHref(depSlug)}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigateDoc(depSlug);
                            }}
                            className="border border-[var(--forma-border)] bg-[var(--forma-surface-alt)] px-2 py-0.5 text-[11px] font-bold text-[var(--forma-fg)] hover:bg-[var(--forma-accent)] hover:text-[var(--forma-accent-fg)]"
                          >
                            {depSlug}
                          </a>
                        );
                      })}
                    </div>
                  ) : (
                    <span className="text-[var(--forma-muted)]">none</span>
                  )}
                </div>

                <div>
                  <div className="text-[11px] text-[var(--forma-muted)] mb-1.5">
                    GENERATED FILES
                  </div>
                  <ul className="flex flex-col gap-1">
                    {(regMeta?.files ?? []).map((f) => (
                      <li
                        key={f.path}
                        className="border border-[var(--forma-border-subtle)] bg-[var(--forma-surface-alt)] px-2.5 py-1 text-[11px] text-[var(--forma-fg)]"
                      >
                        {f.target || f.path}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-[var(--forma-border-subtle)] pt-3 text-[11px] text-[var(--forma-muted)] leading-relaxed">
                  {locale === "vi"
                    ? "Tiếp cận (a11y): Đạt chuẩn :focus-visible trên 10 tổ hợp theme × mode và tự động đồng bộ prefers-reduced-motion của hệ điều hành."
                    : "Accessibility: High-contrast :focus-visible outlines across all 10 theme × mode pairs and automatic OS prefers-reduced-motion sync."}
                </div>
              </CardContent>
            </Card>
          </aside>
        </div>

        {/* Prev / Next Component Navigation */}
        <nav
          aria-label={locale === "vi" ? "Điều hướng component" : "Component pagination"}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-[var(--forma-border)] pt-6"
        >
          {prevItem ? (
            <a
              href={getDocHref(prevItem.slug)}
              onClick={(e) => {
                e.preventDefault();
                onNavigateDoc(prevItem.slug);
              }}
              className="forma-interactive flex flex-col gap-1 bg-[var(--forma-surface)] p-4 text-left"
            >
              <span className="forma-mono text-[11px] font-bold uppercase text-[var(--forma-muted)]">
                ← {locale === "vi" ? "MỤC TRƯỚC" : "PREVIOUS"}
              </span>
              <span className="forma-display text-lg font-bold text-[var(--forma-fg)]">
                {prevItem.title}
              </span>
            </a>
          ) : (
            <div />
          )}

          {nextItem ? (
            <a
              href={getDocHref(nextItem.slug)}
              onClick={(e) => {
                e.preventDefault();
                onNavigateDoc(nextItem.slug);
              }}
              className="forma-interactive flex flex-col gap-1 bg-[var(--forma-surface)] p-4 text-right"
            >
              <span className="forma-mono text-[11px] font-bold uppercase text-[var(--forma-muted)]">
                {locale === "vi" ? "MỤC TIẾP THEO" : "NEXT"} →
              </span>
              <span className="forma-display text-lg font-bold text-[var(--forma-fg)]">
                {nextItem.title}
              </span>
            </a>
          ) : null}
        </nav>
      </div>
    </TooltipProvider>
  );
}
