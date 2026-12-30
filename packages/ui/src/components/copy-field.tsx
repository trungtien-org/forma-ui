/**
 * @registry
 * name="copy-field"
 * type="ui"
 * title="CopyField"
 * description="Single-line architectural command/code copy field with width-stable Copied swap (70-110ms), polite live announcement, and click-to-select."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";

export interface CopyFieldProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
  label?: string;
  prefix?: string;
  copyLabel?: string;
  copiedLabel?: string;
  copiedDurationMs?: number;
  onCopied?: (value: string) => void;
  size?: "sm" | "md";
  truncate?: boolean;
}

export function CopyField({
  value,
  label,
  prefix = "$",
  copyLabel = "COPY",
  copiedLabel = "COPIED ✓",
  copiedDurationMs = 1600,
  onCopied,
  size = "md",
  truncate = false,
  className,
  ...props
}: CopyFieldProps) {
  const { theme, playSound } = useForma();
  const [copied, setCopied] = React.useState(false);
  const [copyError, setCopyError] = React.useState<string | null>(null);
  const [hasCopiedOnce, setHasCopiedOnce] = React.useState(false);
  const timerRef = React.useRef<number | null>(null);
  const codeRef = React.useRef<HTMLElement | null>(null);

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    setCopyError(null);
    let ok = false;
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        await navigator.clipboard.writeText(value);
        ok = true;
      }
    } catch {
      ok = false;
    }

    if (!ok && typeof document !== "undefined" && typeof document.execCommand === "function") {
      try {
        const ta = document.createElement("textarea");
        ta.value = value;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand("copy");
        document.body.removeChild(ta);
      } catch {
        ok = false;
      }
    }

    if (!ok) {
      setCopied(false);
      setCopyError("Clipboard blocked — select text to copy manually.");
      return;
    }

    playSound("confirm");
    setHasCopiedOnce(true);
    setCopied(true);
    onCopied?.(value);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), copiedDurationMs);
  };

  const handleSelectText = () => {
    if (typeof window === "undefined" || !codeRef.current) return;
    const sel = window.getSelection();
    if (!sel) return;
    const range = document.createRange();
    range.selectNodeContents(codeRef.current);
    sel.removeAllRanges();
    sel.addRange(range);
  };

  return (
    <div className={cn("flex min-w-0 max-w-full flex-col gap-1.5", className)} {...props}>
      {label ? (
        <span className="forma-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--forma-muted)]">
          {label}
        </span>
      ) : null}
      <div
        className={cn(
          "flex min-w-0 max-w-full items-stretch bg-[var(--forma-surface)] border-[var(--forma-border-width)] border-[var(--forma-border)] rounded-[var(--forma-radius)]",
          theme === "swiss" && "border-[var(--forma-border)]",
          theme === "tui" && "bg-[var(--forma-bg)]",
          theme === "poster" && "border-l-4 border-l-[var(--forma-secondary)]",
          size === "sm" ? "min-h-8" : "min-h-10",
        )}
      >
        {prefix ? (
          <span
            aria-hidden="true"
            className={cn(
              "forma-mono flex shrink-0 select-none items-center px-2.5 text-xs font-bold",
              theme === "bauhaus" || theme === "tui"
                ? "text-[var(--forma-accent)]"
                : "text-[var(--forma-muted)]",
            )}
          >
            {prefix}
          </span>
        ) : null}

        <code
          ref={codeRef}
          onClick={handleSelectText}
          title={value}
          className={cn(
            "forma-mono flex min-w-0 flex-1 cursor-text items-center py-1.5 pr-3 text-xs font-medium text-[var(--forma-fg)]",
            !prefix && "pl-3",
            truncate ? "overflow-hidden" : "overflow-x-auto whitespace-nowrap",
          )}
        >
          <span className={truncate ? "truncate" : "whitespace-nowrap"}>{value}</span>
        </code>

        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? `${copiedLabel}` : `Copy ${label ?? value}`}
          className={cn(
            "forma-touch-target forma-mono inline-flex shrink-0 cursor-pointer items-center justify-center border-l border-[var(--forma-border)] px-3 text-[11px] font-bold uppercase tracking-[0.08em] transition-[background-color,color] duration-[var(--forma-dur-fast)] ease-[var(--forma-ease-out)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--forma-focus-ring)]",
            copied
              ? "bg-[var(--forma-accent)] text-[var(--forma-accent-fg)]"
              : theme === "bauhaus"
                ? "bg-[var(--forma-secondary)] text-[var(--forma-secondary-fg)] hover:brightness-110"
                : theme === "brutal"
                  ? "bg-[var(--forma-accent)] text-[var(--forma-accent-fg)]"
                  : theme === "poster"
                    ? "bg-[var(--forma-accent)] text-[var(--forma-accent-fg)] hover:brightness-95"
                    : theme === "tui"
                      ? "bg-[var(--forma-surface-alt)] text-[var(--forma-accent)] hover:bg-[var(--forma-accent)] hover:text-[var(--forma-accent-fg)]"
                      : "bg-[var(--forma-fg)] text-[var(--forma-bg)] hover:bg-[var(--forma-accent)] hover:text-[var(--forma-accent-fg)]",
          )}
        >
          <span className="forma-text-swap">
            <span
              className={cn(
                copied && "invisible",
                !copied && hasCopiedOnce && "forma-text-swap-active",
              )}
              aria-hidden={copied || undefined}
            >
              {copyLabel}
            </span>
            <span
              className={cn(
                !copied && "invisible",
                copied && "forma-text-swap-active",
              )}
              aria-hidden={!copied || undefined}
            >
              {copiedLabel}
            </span>
          </span>
        </button>
      </div>
      {copyError ? (
        <span className="forma-mono text-[11px] font-semibold text-[var(--forma-danger)]" role="alert">
          {copyError}
        </span>
      ) : null}
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? "Copied to clipboard" : ""}
      </span>
    </div>
  );
}
