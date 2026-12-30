import * as React from "react";
import {
  CodeBlock,
  Dialog,
  DialogContent,
  DialogTrigger,
  writeClipboardText,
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
  const [copiedCmd, setCopiedCmd] = React.useState<"idle" | "ok" | "error">("idle");
  const timerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const shadcnCmd = `npx shadcn@latest add ${REGISTRY_BASE}/${item.slug}.json`;
  const cliCmd = `node packages/cli/dist/index.js add ${item.slug}`;
  const catLabel = CATEGORY_LABELS[item.category][locale];

  const copyShadcn = async () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    const ok = await writeClipboardText(shadcnCmd);
    if (!ok) {
      setCopiedCmd("error");
      return;
    }
    setCopiedCmd("ok");
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      setCopiedCmd("idle");
    }, 1800);
  };

  return (
    <article
      id={`item-${item.slug}`}
      className={
        item.span === "full"
          ? "forma-specimen-row lg:col-span-2 flex flex-col pt-4"
          : "forma-specimen-row flex flex-col pt-4"
      }
    >
      {/* Clean Specimen Header Rail — hairline Swiss editorial hierarchy, no noisy card chrome */}
      <header className="flex items-start justify-between gap-3 px-1 pb-3">
        <div className="flex flex-col gap-1 min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-2.5">
            <span className="forma-mono forma-tabular text-xs font-semibold text-[var(--forma-accent)]">
              {String(index + 1).padStart(3, "0")}
            </span>
            <h3 className="forma-display text-lg font-bold text-[var(--forma-fg)] m-0 leading-snug">
              {docHref ? (
                <a
                  href={docHref}
                  onClick={(e) => {
                    if (onOpenDoc) {
                      e.preventDefault();
                      onOpenDoc(item.slug);
                    }
                  }}
                  className="hover:text-[var(--forma-accent)] hover:underline"
                >
                  {item.title}
                </a>
              ) : (
                item.title
              )}
            </h3>
            <span className="forma-mono text-[11px] text-[var(--forma-muted)]">
              {catLabel}
            </span>
          </div>
          <p className="forma-docs-prose text-sm text-[var(--forma-muted)] m-0">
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
            className="forma-mono shrink-0 text-xs font-semibold text-[var(--forma-fg)] hover:text-[var(--forma-accent)] hover:underline pt-1"
          >
            {locale === "vi" ? "Tài liệu →" : "Docs →"}
          </a>
        ) : null}
      </header>

      {/* Calm Interactive Preview Stage */}
      <div className="border border-[var(--forma-border-subtle)] bg-[var(--forma-surface)] p-5 sm:p-6 overflow-x-auto">
        {item.render(locale)}
      </div>

      {/* Optional inline JSX code viewer */}
      {showCode ? (
        <div className="border-x border-b border-[var(--forma-border-subtle)] bg-[var(--forma-surface)] p-4 flex flex-col gap-2">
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

      {/* Minimalist Specimen Action Strip */}
      <footer className="flex flex-wrap items-center justify-between gap-2 pt-2.5 px-1 text-xs text-[var(--forma-muted)]">
        <code className="forma-mono text-[11px] text-[var(--forma-muted)]">
          {item.slug}
        </code>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={copyShadcn}
            title={shadcnCmd}
            className="forma-touch-target cursor-pointer font-medium text-[var(--forma-fg)] hover:text-[var(--forma-accent)] hover:underline"
          >
            {copiedCmd === "ok"
              ? locale === "vi"
                ? "Đã chép lệnh ✓"
                : "Copied ✓"
              : copiedCmd === "error"
                ? locale === "vi"
                  ? "Không truy cập clipboard"
                  : "Clipboard blocked"
                : locale === "vi"
                  ? "Chép lệnh shadcn"
                  : "Copy shadcn"}
          </button>
          <span className="sr-only" role="status" aria-live="polite">
            {copiedCmd === "ok"
              ? `Copied install command for ${item.slug}`
              : copiedCmd === "error"
                ? `Could not access clipboard for ${item.slug}`
                : ""}
          </span>

          <button
            type="button"
            onClick={() => setShowCode((v) => !v)}
            className="forma-touch-target cursor-pointer font-medium text-[var(--forma-fg)] hover:text-[var(--forma-accent)] hover:underline"
          >
            {showCode
              ? locale === "vi"
                ? "Ẩn mã"
                : "Hide code"
              : locale === "vi"
                ? "Xem JSX"
                : "JSX"}
          </button>

          <Dialog>
            <DialogTrigger
              render={
                <button
                  type="button"
                  className="forma-touch-target cursor-pointer font-medium text-[var(--forma-fg)] hover:text-[var(--forma-accent)] hover:underline"
                />
              }
            >
              {locale === "vi" ? "Phóng lớn" : "Inspect"}
            </DialogTrigger>
            <DialogContent
              className="w-[min(95vw,920px)] max-h-[88vh] overflow-y-auto"
              index={`${item.kind.toUpperCase()} · ${item.slug}`}
              title={item.title}
              description={locale === "vi" ? item.descriptionVi : item.descriptionEn}
            >
              <div className="flex flex-col gap-4">
                <div className="border border-[var(--forma-border-subtle)] bg-[var(--forma-bg)] p-5 overflow-x-auto">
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
