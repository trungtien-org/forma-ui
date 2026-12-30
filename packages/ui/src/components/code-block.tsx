/**
 * @registry
 * name="code-block"
 * type="ui"
 * title="CodeBlock"
 * description="Monospace code specimen with line numbers, language tag, and one-click clipboard copy."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn, writeClipboardText } from "../lib/cn";

export interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
  showLineNumbers?: boolean;
  className?: string;
}

export function CodeBlock({
  code,
  language = "tsx",
  filename,
  showLineNumbers = true,
  className,
}: CodeBlockProps) {
  const [copied, setCopied] = React.useState(false);
  const [copyError, setCopyError] = React.useState<string | null>(null);
  const [hasCopiedOnce, setHasCopiedOnce] = React.useState(false);
  const timerRef = React.useRef<number | null>(null);
  const lines = code.replace(/\n$/, "").split("\n");

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setCopyError(null);
    const ok = await writeClipboardText(code);
    if (!ok) {
      setCopied(false);
      setCopyError("Clipboard unavailable — select code to copy manually or retry.");
      return;
    }
    setHasCopiedOnce(true);
    setCopied(true);
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      setCopied(false);
    }, 1800);
  };

  return (
    <div className={cn("forma-frame overflow-hidden bg-[var(--forma-surface)]", className)}>
      <div className="flex items-center justify-between gap-2 border-b border-[var(--forma-border-subtle)] bg-[var(--forma-surface-alt)] px-3 py-1.5">
        <span className="forma-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--forma-muted)]">
          {filename ? `${filename} · ${language}` : language}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="forma-touch-target forma-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--forma-fg)] hover:text-[var(--forma-accent)] cursor-pointer"
        >
          <span className="forma-text-swap">
            <span
              className={cn(
                copied && "invisible",
                !copied && hasCopiedOnce && "forma-text-swap-active",
              )}
              aria-hidden={copied || undefined}
            >
              {copyError ? "RETRY COPY" : "COPY"}
            </span>
            <span
              className={cn(
                !copied && "invisible",
                copied && "forma-text-swap-active",
              )}
              aria-hidden={!copied || undefined}
            >
              COPIED ✓
            </span>
          </span>
        </button>
        <span className="sr-only" role="status" aria-live="polite">
          {copied ? "Copied code to clipboard" : ""}
        </span>
      </div>
      {copyError ? (
        <div
          role="alert"
          className="forma-mono border-b border-[var(--forma-border-subtle)] bg-[var(--forma-surface-alt)] px-3 py-1.5 text-[11px] font-semibold text-[var(--forma-danger)]"
        >
          {copyError}
        </div>
      ) : null}
      <pre className="forma-mono overflow-x-auto p-3.5 text-xs leading-relaxed text-[var(--forma-fg)]">
        <code>
          {lines.map((line, idx) => (
            <div key={idx} className="flex gap-4">
              {showLineNumbers ? (
                <span className="select-none text-[var(--forma-muted)] opacity-60 w-6 text-right shrink-0">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              ) : null}
              <span className="whitespace-pre">{line || " "}</span>
            </div>
          ))}
        </code>
      </pre>
    </div>
  );
}
