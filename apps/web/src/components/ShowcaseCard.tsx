import * as React from "react";
import {
  Badge,
  CodeBlock,
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@trungtien-org/forma-ui";
import type { Locale } from "../i18n";
import { CATEGORY_LABELS, type ShowcaseItem } from "../data/types";

interface ShowcaseCardProps {
  item: ShowcaseItem;
  index: number;
  locale: Locale;
  onOpenDoc?: (slug: string) => void;
  docHref?: string;
}

const REGISTRY_BASE = "https://trungtien-org.github.io/forma-ui/r";

export function ShowcaseCard({
  item,
  index,
  locale,
  onOpenDoc,
  docHref,
}: ShowcaseCardProps) {
  const [showCode, setShowCode] = React.useState(false);
  const [copiedCmd, setCopiedCmd] = React.useState(false);
  const [hasCopiedOnce, setHasCopiedOnce] = React.useState(false);

  const shadcnCmd = `npx shadcn@latest add ${REGISTRY_BASE}/${item.slug}.json`;
  const cliCmd = `node packages/cli/dist/index.js add ${item.slug}`;
  const catLabel = CATEGORY_LABELS[item.category][locale];

  const copyShadcn = async () => {
    try {
      await navigator.clipboard?.writeText(shadcnCmd);
    } catch {
      // ignore
    }
    setHasCopiedOnce(true);
    setCopiedCmd(true);
    window.setTimeout(() => setCopiedCmd(false), 1500);
  };

  return (
    <article
      id={`item-${item.slug}`}
      className={
        item.span === "full"
          ? "forma-showcase-card forma-frame lg:col-span-2 flex flex-col bg-[var(--forma-surface)]"
          : "forma-showcase-card forma-frame flex flex-col bg-[var(--forma-surface)]"
      }
    >
      {/* Header rail */}
      <header className="forma-showcase-header flex flex-wrap items-start justify-between gap-2 border-b border-[var(--forma-border)] bg-[var(--forma-surface-alt)] px-4 py-3">
        <div className="flex flex-col gap-1 min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="forma-mono forma-tabular bg-[var(--forma-fg)] px-1.5 py-0.5 text-[11px] font-bold text-[var(--forma-bg)]">
              {String(index + 1).padStart(3, "0")}
            </span>
            <Badge variant={item.kind === "block" ? "accent" : "outline"}>
              {catLabel}
            </Badge>
            <code className="forma-mono text-[11px] font-semibold text-[var(--forma-muted)]">
              {item.slug}
            </code>
          </div>
          <h3 className="forma-display text-base sm:text-lg font-bold text-[var(--forma-fg)]">
            {docHref ? (
              <a
                href={docHref}
                onClick={(e) => {
                  if (onOpenDoc) {
                    e.preventDefault();
                    onOpenDoc(item.slug);
                  }
                }}
                className="hover:underline"
              >
                {item.title}
              </a>
            ) : (
              item.title
            )}
          </h3>
          <p className="text-xs text-[var(--forma-muted)] leading-relaxed">
            {locale === "vi" ? item.descriptionVi : item.descriptionEn}
          </p>
        </div>

        {docHref ? (
          <a
            href={docHref}
            onClick={(e) => {
              if (onOpenDoc) {
                e.preventDefault();
                onOpenDoc(item.slug);
              }
            }}
            className="forma-mono shrink-0 border border-current/40 px-2.5 py-1 text-[11px] font-bold uppercase hover:underline"
          >
            {locale === "vi" ? "CHI TIẾT →" : "DOCS →"}
          </a>
        ) : null}
      </header>

      {/* Live interactive preview stage */}
      <div className="flex-1 p-4 sm:p-5 bg-[var(--forma-bg)]/45 overflow-x-auto">
        {item.render(locale)}
      </div>

      {/* Optional inline JSX code viewer */}
      {showCode ? (
        <div className="border-t border-[var(--forma-border)] bg-[var(--forma-surface)] p-4 flex flex-col gap-2">
          <CodeBlock
            language="tsx"
            filename={`${item.slug}.tsx`}
            showLineNumbers={false}
            code={item.jsx}
          />
          <CodeBlock
            language="bash"
            filename="shadcn registry"
            showLineNumbers={false}
            code={shadcnCmd}
          />
        </div>
      ) : null}

      {/* Action footer */}
      <footer className="forma-mono flex flex-wrap items-center justify-between gap-2 border-t border-[var(--forma-border)] bg-[var(--forma-surface-alt)] px-4 py-2 text-[11px]">
        <button
          type="button"
          onClick={copyShadcn}
          title={shadcnCmd}
          className="forma-touch-target cursor-pointer truncate max-w-[260px] sm:max-w-[340px] text-left font-bold text-[var(--forma-fg)] hover:text-[var(--forma-accent)]"
        >
          <span className="forma-text-swap">
            <span
              className={
                copiedCmd
                  ? "invisible"
                  : hasCopiedOnce
                    ? "forma-text-swap-active"
                    : undefined
              }
              aria-hidden={copiedCmd || undefined}
            >
              {`$ npx shadcn@latest add …/${item.slug}.json`}
            </span>
            <span
              className={
                copiedCmd ? "forma-text-swap-active" : "invisible"
              }
              aria-hidden={!copiedCmd || undefined}
            >
              {locale === "vi" ? "✓ ĐÃ SAO CHÉP SHADCN" : "✓ COPIED SHADCN ADD"}
            </span>
          </span>
        </button>
        <span className="sr-only" role="status" aria-live="polite">
          {copiedCmd ? `Copied install command for ${item.slug}` : ""}
        </span>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setShowCode((v) => !v)}
            className="forma-touch-target forma-interactive bg-[var(--forma-surface)] px-2.5 py-1 text-[11px] font-bold uppercase text-[var(--forma-fg)]"
          >
            {showCode
              ? locale === "vi"
                ? "ẨN JSX"
                : "HIDE JSX"
              : "</> JSX"}
          </button>

          <Dialog>
            <DialogTrigger
              render={
                <button
                  type="button"
                  className="forma-touch-target forma-interactive bg-[var(--forma-fg)] px-2.5 py-1 text-[11px] font-bold uppercase text-[var(--forma-bg)]"
                />
              }
            >
              {locale === "vi" ? "⤢ XEM LỚN" : "⤢ INSPECT"}
            </DialogTrigger>
            <DialogContent
              className="w-[min(95vw,920px)] max-h-[88vh] overflow-y-auto"
              index={`${item.kind.toUpperCase()} · ${item.slug}`}
              title={item.title}
              description={locale === "vi" ? item.descriptionVi : item.descriptionEn}
            >
              <div className="flex flex-col gap-4">
                <div className="forma-panel p-4 overflow-x-auto">
                  {item.render(locale)}
                </div>
                <CodeBlock
                  language="tsx"
                  filename="usage.tsx"
                  showLineNumbers={false}
                  code={item.jsx}
                />
                <CodeBlock
                  language="bash"
                  filename="install"
                  showLineNumbers={false}
                  code={`${shadcnCmd}\n# or from local repo build:\n${cliCmd}`}
                />
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </footer>
    </article>
  );
}
