import * as React from "react";
import {
  Button,
  FORMA_ICONS,
  FORMA_ICON_CATEGORIES,
  FORMA_ICON_NAMES,
  Input,
  writeClipboardText,
  type FormaIconCategory,
  type FormaIconName,
} from "@trungtien-org/forma-ui";
import { COPY, type Locale } from "../i18n";

const CATEGORIES: Array<"all" | FormaIconCategory> = [
  "all",
  "grid",
  "geometry",
  "transit",
  "terminal",
  "editorial",
  "ui",
];

export function IconsSection({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<"all" | FormaIconCategory>("all");
  const [copied, setCopied] = React.useState<string | null>(null);
  const [copyError, setCopyError] = React.useState<{ name: FormaIconName; snippet: string } | null>(
    null,
  );
  const timerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const visible = FORMA_ICON_NAMES.filter((name) => {
    const matchesCat =
      category === "all" || FORMA_ICON_CATEGORIES[name] === category;
    const matchesQuery =
      !query.trim() ||
      name.toLowerCase().includes(query.trim().toLowerCase());
    return matchesCat && matchesQuery;
  });

  const handleCopy = async (name: FormaIconName) => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setCopyError(null);
    const snippet = `<${name} size={20} />`;
    const ok = await writeClipboardText(snippet);
    if (!ok) {
      setCopied(null);
      setCopyError({ name, snippet });
      return;
    }
    setCopied(name);
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      setCopied(null);
    }, 1500);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="forma-section-head border-b border-[var(--forma-border-subtle)] pb-5">
        <span className="forma-mono text-xs font-semibold text-[var(--forma-accent)]">
          @trungtien-org/forma-ui/icons · 24×24 SVG
        </span>
        <h1 className="forma-display text-3xl sm:text-4xl font-bold text-[var(--forma-fg)] m-0">
          {t.iconsTitle}
        </h1>
        <p className="forma-docs-prose max-w-3xl text-sm sm:text-base text-[var(--forma-muted)] m-0">
          {t.iconsSubtitle}
        </p>
      </div>

      {copyError ? (
        <div
          role="alert"
          className="forma-surface flex flex-wrap items-center justify-between gap-3 border-[var(--forma-danger)] bg-[var(--forma-surface)] px-4 py-3 text-xs"
        >
          <div className="flex flex-col gap-1">
            <span className="font-semibold text-[var(--forma-danger)]">
              {locale === "vi"
                ? "Trình duyệt chặn truy cập clipboard — hãy sao chép thủ công đoạn JSX bên dưới hoặc thử lại:"
                : "Clipboard unavailable — copy this JSX manually or retry:"}
            </span>
            <code className="forma-mono text-[var(--forma-fg)] select-all">
              {copyError.snippet}
            </code>
          </div>
          <Button size="sm" variant="outline" onClick={() => handleCopy(copyError.name)}>
            {locale === "vi" ? "Thử lại" : "Retry"}
          </Button>
        </div>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => (
            <Button
              key={cat}
              size="sm"
              variant={category === cat ? "primary" : "outline"}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </Button>
          ))}
        </div>
        <Input
          mono
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={locale === "vi" ? "Tìm biểu tượng…" : "Search icon…"}
          className="w-56"
        />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {visible.map((name) => {
          const Icon = FORMA_ICONS[name];
          const isCopied = copied === name;
          return (
            <button
              key={name}
              type="button"
              onClick={() => handleCopy(name)}
              className="forma-interactive flex flex-col items-center justify-between gap-3 bg-[var(--forma-surface)] p-4 text-center hover:bg-[var(--forma-surface-alt)]"
            >
              <Icon size={24} className="text-[var(--forma-fg)]" />
              <div className="flex flex-col gap-0.5 w-full">
                <span className="forma-mono text-[11px] font-semibold text-[var(--forma-fg)] truncate">
                  {isCopied ? "COPIED ✓" : name.replace(/Icon$/, "")}
                </span>
                <span className="forma-mono text-[11px] uppercase text-[var(--forma-muted)]">
                  {FORMA_ICON_CATEGORIES[name]}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
