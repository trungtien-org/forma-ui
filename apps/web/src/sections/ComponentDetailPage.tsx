import * as React from "react";
import {
  CodeBlock,
  CopyField,
  FORMA_THEMES,
  FORMA_THEME_META,
  FormaProvider,
  Kinetic404,
  SegmentedControl,
  TooltipProvider,
  useForma,
  type FormaMode,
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
  const { theme: globalTheme, mode: globalMode, setTheme: setGlobalTheme, setMode: setGlobalMode } =
    useForma();

  // Playground stage has its own scoped movement & mode so docs prose below stays calm & legible
  const [stageTheme, setStageTheme] = React.useState<FormaTheme>(globalTheme);
  const [stageMode, setStageMode] = React.useState<FormaMode>(globalMode);

  React.useEffect(() => {
    setStageTheme(globalTheme);
    setStageMode(globalMode);
  }, [globalTheme, globalMode, slug]);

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
  const isPlaygroundModified = stageTheme !== globalTheme || stageMode !== globalMode;
  const indentedJsx = item.jsx
    .split("\n")
    .map((line) => `  ${line}`)
    .join("\n");
  const liveUsageCode = isPlaygroundModified
    ? `<FormaProvider theme="${stageTheme}" mode="${stageMode}">\n${indentedJsx}\n</FormaProvider>`
    : item.jsx;

  return (
    <TooltipProvider>
      <div className="flex flex-col gap-10 max-w-6xl mx-auto">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs text-[var(--forma-muted)]"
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
              ? locale === "vi"
                ? "Khối giao diện"
                : "Blocks"
              : locale === "vi"
                ? "Thành phần"
                : "Components"}
          </a>
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-[var(--forma-fg)]" aria-current="page">
            {item.title}
          </span>
        </nav>

        {/* Calm Editorial Docs Header */}
        <header className="flex flex-col gap-3 border-b border-[var(--forma-border-subtle)] pb-6">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="forma-mono forma-tabular font-semibold text-[var(--forma-accent)]">
              {String(itemIndex + 1).padStart(3, "0")} / {ALL_SHOWCASE_ITEMS.length}
            </span>
            <span className="text-[var(--forma-muted)]">·</span>
            <span className="text-[var(--forma-muted)]">{catLabel}</span>
            <span className="text-[var(--forma-muted)]">·</span>
            <code className="forma-mono text-[var(--forma-muted)]">{item.slug}</code>
          </div>
          <h1 className="forma-display text-3xl sm:text-5xl font-bold text-[var(--forma-fg)] m-0">
            {item.title}
          </h1>
          <p className="forma-docs-prose max-w-3xl text-base text-[var(--forma-muted)] m-0">
            {locale === "vi" ? item.descriptionVi : item.descriptionEn}
          </p>
        </header>

        {/* Isolated Interactive Playground Stage (decoupled from calm reading docs below) */}
        <section
          aria-label={locale === "vi" ? "Sân khấu tương tác trực tiếp" : "Interactive playground"}
          className="border border-[var(--forma-border)] bg-[var(--forma-surface)] flex flex-col"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--forma-border-subtle)] px-4 py-3">
            <div className="flex flex-wrap items-center gap-2 min-w-0">
              <SegmentedControl
                size="sm"
                ariaLabel={locale === "vi" ? "Trường phái xem thử" : "Preview movement"}
                value={stageTheme}
                onValueChange={(next: FormaTheme) => {
                  setStageTheme(next);
                  if (next === "tui") setStageMode("dark");
                }}
                options={FORMA_THEMES.map((id) => ({
                  value: id,
                  label: locale === "vi" ? FORMA_THEME_META[id].nameVi : FORMA_THEME_META[id].name,
                }))}
              />
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setStageMode((m) => (m === "light" ? "dark" : "light"))}
                className="forma-touch-target cursor-pointer border border-[var(--forma-border-subtle)] bg-[var(--forma-bg)] px-2.5 py-1.5 text-xs font-medium text-[var(--forma-fg)] hover:border-[var(--forma-border)]"
              >
                {stageMode === "light"
                  ? locale === "vi"
                    ? "Nền tối"
                    : "Dark"
                  : locale === "vi"
                    ? "Nền sáng"
                    : "Light"}
              </button>
              {isPlaygroundModified ? (
                <>
                  <button
                    type="button"
                    data-testid="playground-reset"
                    onClick={() => {
                      setStageTheme(globalTheme);
                      setStageMode(globalMode);
                    }}
                    className="forma-touch-target cursor-pointer border border-[var(--forma-border-subtle)] bg-[var(--forma-bg)] px-2.5 py-1.5 text-xs font-medium text-[var(--forma-muted)] hover:border-[var(--forma-border)] hover:text-[var(--forma-fg)]"
                  >
                    {locale === "vi" ? "Đặt lại" : "Reset"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setGlobalTheme(stageTheme);
                      setGlobalMode(stageMode);
                    }}
                    className="forma-touch-target cursor-pointer text-xs font-semibold text-[var(--forma-accent)] hover:underline"
                  >
                    {locale === "vi" ? "Áp dụng toàn trang" : "Apply to page"}
                  </button>
                </>
              ) : null}
            </div>
          </div>

          <FormaProvider
            target="self"
            theme={stageTheme}
            mode={stageMode}
            className="p-6 sm:p-10 overflow-x-auto"
          >
            {item.render(locale)}
          </FormaProvider>
        </section>

        {/* Calm Documentation Body: Usage + Installation + API Spec */}
        <div className="forma-docs-prose grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 flex flex-col gap-8">
            <section className="flex flex-col gap-3">
              <h2 className="forma-display text-xl font-bold text-[var(--forma-fg)] m-0">
                {locale === "vi" ? "Mã nguồn JSX" : "Usage"}
              </h2>
              <p className="text-sm text-[var(--forma-muted)] m-0">
                {locale === "vi"
                  ? "Một đoạn mã JSX dùng chung cho cả 5 trường phái khi đặt trong <FormaProvider>."
                  : "The same JSX adapts across all 5 graphic movements when rendered inside <FormaProvider>."}
              </p>
              <CodeBlock
                language="tsx"
                filename={`${item.slug}.tsx`}
                showLineNumbers
                code={liveUsageCode}
              />
            </section>

            <section className="flex flex-col gap-3 border-t border-[var(--forma-border-subtle)] pt-6">
              <h2 className="forma-display text-xl font-bold text-[var(--forma-fg)] m-0">
                {locale === "vi" ? "Cài đặt qua shadcn Registry" : "Installation"}
              </h2>
              <p className="text-sm text-[var(--forma-muted)] m-0">
                {locale === "vi"
                  ? "Tự động tải các phụ thuộc registry và viết lại import sang @/lib/forma/*, @/components/ui/forma/*."
                  : "Automatically resolves full-URL registryDependencies and rewrites imports to @/lib/forma/* and @/components/ui/forma/*."}
              </p>
              <CopyField
                value={shadcnCmd}
                label="shadcn CLI"
                copyLabel={locale === "vi" ? "Sao chép" : "Copy"}
                copiedLabel={locale === "vi" ? "Đã chép ✓" : "Copied ✓"}
              />
              <CopyField
                value={cliCmd}
                label={locale === "vi" ? "CLI cục bộ từ repo" : "Local CLI (cloned repo)"}
                copyLabel={locale === "vi" ? "Sao chép" : "Copy"}
                copiedLabel={locale === "vi" ? "Đã chép ✓" : "Copied ✓"}
              />
              <div>
                <a
                  href={`${REGISTRY_BASE}/${item.slug}.json`}
                  target="_blank"
                  rel="noreferrer"
                  className="forma-mono text-xs font-semibold text-[var(--forma-accent)] hover:underline"
                >
                  {locale === "vi" ? "Mở tệp Registry JSON ↗" : "Inspect Registry JSON ↗"}
                </a>
              </div>
            </section>
          </div>

          {/* Static Reference Metadata */}
          <aside className="lg:col-span-5 flex flex-col gap-5 border-t lg:border-t-0 lg:border-l border-[var(--forma-border-subtle)] pt-6 lg:pt-0 lg:pl-8 text-sm">
            <h2 className="forma-display text-lg font-bold text-[var(--forma-fg)] m-0">
              {locale === "vi" ? "Thông số Registry" : "Registry Reference"}
            </h2>

            <dl className="grid grid-cols-2 gap-4 m-0 text-xs">
              <div>
                <dt className="text-[var(--forma-muted)]">Slug</dt>
                <dd className="forma-mono font-semibold text-[var(--forma-fg)] m-0 mt-0.5">
                  {item.slug}
                </dd>
              </div>
              <div>
                <dt className="text-[var(--forma-muted)]">
                  {locale === "vi" ? "Phân loại" : "Type"}
                </dt>
                <dd className="forma-mono font-semibold text-[var(--forma-fg)] m-0 mt-0.5">
                  {regMeta?.type ?? `registry:${item.kind}`}
                </dd>
              </div>
            </dl>

            <div className="flex flex-col gap-1.5 border-t border-[var(--forma-border-subtle)] pt-4">
              <span className="text-xs font-semibold text-[var(--forma-muted)]">
                {locale === "vi" ? "Phụ thuộc npm" : "NPM Dependencies"}
              </span>
              {regMeta?.dependencies && regMeta.dependencies.length > 0 ? (
                <div className="flex flex-wrap gap-1.5">
                  {regMeta.dependencies.map((dep) => (
                    <code
                      key={dep}
                      className="forma-mono border border-[var(--forma-border-subtle)] bg-[var(--forma-surface)] px-2 py-0.5 text-xs font-medium text-[var(--forma-fg)]"
                    >
                      {dep}
                    </code>
                  ))}
                </div>
              ) : (
                <span className="text-xs text-[var(--forma-muted)]">
                  {locale === "vi" ? "Không phụ thuộc ngoài" : "Zero extra npm dependencies"}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-1.5 border-t border-[var(--forma-border-subtle)] pt-4">
              <span className="text-xs font-semibold text-[var(--forma-muted)]">
                {locale === "vi" ? "Phụ thuộc Registry" : "Registry Dependencies"}
              </span>
              {regMeta?.registryDependencies && regMeta.registryDependencies.length > 0 ? (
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
                        className="forma-mono border border-[var(--forma-border-subtle)] bg-[var(--forma-surface)] px-2 py-1 text-xs font-medium text-[var(--forma-fg)] hover:border-[var(--forma-accent)] hover:text-[var(--forma-accent)]"
                      >
                        {depSlug}
                      </a>
                    );
                  })}
                </div>
              ) : (
                <span className="text-xs text-[var(--forma-muted)]">
                  {locale === "vi" ? "Không có" : "None"}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-1.5 border-t border-[var(--forma-border-subtle)] pt-4">
              <span className="text-xs font-semibold text-[var(--forma-muted)]">
                {locale === "vi" ? "Tệp nguồn sinh ra" : "Generated Files"}
              </span>
              <ul className="flex flex-col gap-1 list-none p-0 m-0">
                {(regMeta?.files ?? []).map((f) => (
                  <li
                    key={f.path}
                    className="forma-mono bg-[var(--forma-surface)] border border-[var(--forma-border-subtle)] px-2.5 py-1.5 text-xs text-[var(--forma-fg)] break-all"
                  >
                    {f.target || f.path}
                  </li>
                ))}
              </ul>
            </div>

            <p className="border-t border-[var(--forma-border-subtle)] pt-4 text-xs text-[var(--forma-muted)] m-0 leading-relaxed">
              {locale === "vi"
                ? "Hỗ trợ điều hướng bàn phím với viền :focus-visible rõ ràng và tự động tuân thủ prefers-reduced-motion của hệ điều hành."
                : "Supports keyboard focus with clear :focus-visible outlines and automatically honors the OS prefers-reduced-motion setting."}
            </p>
          </aside>
        </div>

        {/* Prev / Next Component Navigation */}
        <nav
          aria-label={locale === "vi" ? "Điều hướng tài liệu" : "Component pagination"}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-[var(--forma-border-subtle)] pt-6"
        >
          {prevItem ? (
            <a
              href={getDocHref(prevItem.slug)}
              onClick={(e) => {
                e.preventDefault();
                onNavigateDoc(prevItem.slug);
              }}
              className="flex flex-col gap-1 border border-[var(--forma-border-subtle)] bg-[var(--forma-surface)] p-4 text-left hover:border-[var(--forma-border)]"
            >
              <span className="forma-mono text-xs text-[var(--forma-muted)]">
                ← {locale === "vi" ? "Trước đó" : "Previous"}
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
              className="flex flex-col gap-1 border border-[var(--forma-border-subtle)] bg-[var(--forma-surface)] p-4 text-right hover:border-[var(--forma-border)]"
            >
              <span className="forma-mono text-xs text-[var(--forma-muted)]">
                {locale === "vi" ? "Tiếp theo" : "Next"} →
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
