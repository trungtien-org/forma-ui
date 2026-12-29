import * as React from "react";
import { Badge, CodeBlock, Dialog, DialogContent, DialogTrigger } from "forma-ui";
import type { Locale } from "../i18n";
import { CATEGORY_LABELS, type ShowcaseItem } from "../data/types";

interface ShowcaseCardProps {
  item: ShowcaseItem;
  index: number;
  locale: Locale;
}

const REGISTRY_BASE = "https://trungtien-org.github.io/forma-ui/r";

export function ShowcaseCard({ item, index, locale }: ShowcaseCardProps) {
  const [showCode, setShowCode] = React.useState(false);
  const [copiedCli, setCopiedCli] = React.useState(false);

  const cliCmd = `npx @forma-ui/cli add ${item.slug}`;
  const shadcnCmd = `npx shadcn@latest add ${REGISTRY_BASE}/${item.slug}.json`;
  const catLabel = CATEGORY_LABELS[item.category][locale];

  const copyCli = async () => {
    try {
      await navigator.clipboard?.writeText(cliCmd);
    } catch {
      // ignore
    }
    setCopiedCli(true);
    window.setTimeout(() => setCopiedCli(false), 1500);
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
        <div className="flex flex-col gap-1 min-w-0">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="forma-mono forma-tabular bg-[var(--forma-fg)] px-1.5 py-0.5 text-[10px] font-bold text-[var(--forma-bg)]">
              {String(index + 1).padStart(3, "0")}
            </span>
            <Badge variant={item.kind === "block" ? "accent" : "outline"}>
              {catLabel}
            </Badge>
            <code className="forma-mono text-[10px] font-semibold text-[var(--forma-muted)]">
              {item.slug}
            </code>
          </div>
          <h3 className="forma-display text-base sm:text-lg font-bold text-[var(--forma-fg)]">
            {item.title}
          </h3>
          <p className="text-xs text-[var(--forma-muted)] leading-relaxed">
            {locale === "vi" ? item.descriptionVi : item.descriptionEn}
          </p>
        </div>
      </header>

      {/* Live interactive preview stage */}
      <div className="flex-1 p-4 sm:p-5 bg-[var(--forma-bg)]/45 overflow-x-auto">
        {item.render(locale)}
      </div>

      {/* Optional inline JSX code viewer */}
      {showCode ? (
        <div className="border-t border-[var(--forma-border)] bg-[var(--forma-surface)] p-3.5 flex flex-col gap-2">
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
      <footer className="forma-mono flex flex-wrap items-center justify-between gap-2 border-t border-[var(--forma-border)] bg-[var(--forma-surface-alt)] px-3.5 py-2 text-[10px]">
        <button
          type="button"
          onClick={copyCli}
          title={cliCmd}
          className="cursor-pointer truncate max-w-[260px] sm:max-w-none text-left font-bold text-[var(--forma-fg)] hover:text-[var(--forma-accent)]"
        >
          {copiedCli ? "✓ COPIED CLI COMMAND" : `$ ${cliCmd}`}
        </button>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setShowCode((v) => !v)}
            className="forma-interactive bg-[var(--forma-surface)] px-2.5 py-1 text-[10px] font-bold uppercase text-[var(--forma-fg)]"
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
                  className="forma-interactive bg-[var(--forma-fg)] px-2.5 py-1 text-[10px] font-bold uppercase text-[var(--forma-bg)]"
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
                  code={`${cliCmd}\n# or via shadcn CLI:\n${shadcnCmd}`}
                />
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </footer>
    </article>
  );
}
