/**
 * @registry
 * name="export-panel"
 * type="block"
 * title="ExportPanel"
 * description="Multi-format architectural artifact exporter for SVG, JSON tokens, and CSS variables with live code preview and download."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn, writeClipboardText } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";

export type ExportFormat = "svg" | "json" | "css";

export interface ExportPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  artifactName?: string;
}

export function ExportPanel({
  artifactName = "forma-specimen",
  className,
  ...props
}: ExportPanelProps) {
  const { theme, mode, playSound } = useForma();
  const [format, setFormat] = React.useState<ExportFormat>("css");
  const [copied, setCopied] = React.useState(false);
  const [actionError, setActionError] = React.useState<string | null>(null);
  const [downloadNote, setDownloadNote] = React.useState<string | null>(null);
  const timerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const payload = React.useMemo(() => {
    if (format === "svg") {
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 297">\n  <rect width="210" height="297" fill="#F6F5F2"/>\n  <rect x="16" y="16" width="178" height="4" fill="#E1251B"/>\n  <text x="16" y="64" font-family="Space Grotesk" font-weight="700" font-size="24">FORMA // ${theme.toUpperCase()}</text>\n</svg>`;
    }
    if (format === "json") {
      return JSON.stringify(
        {
          system: "forma-ui",
          theme,
          mode,
          gridColumns: 12,
          baselineUnitPx: 4,
          aspectRatio: "DIN_SQRT_2",
        },
        null,
        2,
      );
    }
    return `[data-forma-theme="${theme}"][data-forma-mode="${mode}"] {\n  --forma-unit: 4px;\n  --forma-radius: 0px;\n  --forma-font-display: "Space Grotesk", "Be Vietnam Pro", sans-serif;\n  --forma-font-mono: "IBM Plex Mono", monospace;\n}`;
  }, [format, theme, mode]);

  const handleCopy = async () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setActionError(null);
    const ok = await writeClipboardText(payload);
    if (!ok) {
      setCopied(false);
      setActionError("Clipboard unavailable — select snippet above to copy manually or retry.");
      return;
    }
    playSound("confirm");
    setCopied(true);
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      setCopied(false);
    }, 1500);
  };

  const handleDownload = () => {
    setActionError(null);
    try {
      const mime =
        format === "svg"
          ? "image/svg+xml;charset=utf-8"
          : format === "json"
            ? "application/json;charset=utf-8"
            : "text/css;charset=utf-8";
      const filename = `${artifactName}-${theme}.${format}`;
      const blob = new Blob([payload], { type: mime });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      playSound("confirm");
      setDownloadNote(`Downloaded ${filename} (${payload.length} bytes)`);
    } catch {
      setDownloadNote(null);
      setActionError("Could not generate file download in this browser.");
    }
  };

  return (
    <div
      className={cn("forma-frame flex flex-col bg-[var(--forma-surface)]", className)}
      {...props}
    >
      <div className="forma-mono flex flex-wrap items-center justify-between gap-2 border-b border-[var(--forma-border)] bg-[var(--forma-surface-alt)] px-3 py-2 text-[11px]">
        <span className="font-bold uppercase tracking-[0.1em]">
          EXPORT · {artifactName}.{format}
        </span>
        <div className="inline-flex border border-[var(--forma-border)] divide-x divide-[var(--forma-border)]">
          {(["svg", "json", "css"] as const).map((fmt) => (
            <button
              key={fmt}
              type="button"
              onClick={() => {
                playSound("keyClick");
                setFormat(fmt);
                setActionError(null);
                setDownloadNote(null);
              }}
              className={cn(
                "cursor-pointer px-2.5 py-0.5 text-[11px] font-bold uppercase",
                format === fmt
                  ? "bg-[var(--forma-fg)] text-[var(--forma-bg)]"
                  : "bg-[var(--forma-surface)] text-[var(--forma-fg)]",
              )}
            >
              {fmt}
            </button>
          ))}
        </div>
      </div>

      <pre className="forma-mono overflow-x-auto bg-[var(--forma-bg)] p-3.5 text-[11px] leading-relaxed text-[var(--forma-fg)]">
        <code>{payload}</code>
      </pre>

      {actionError ? (
        <div
          role="alert"
          className="forma-mono border-t border-[var(--forma-border-subtle)] bg-[var(--forma-surface)] px-3 py-1.5 text-[11px] font-semibold text-[var(--forma-danger)]"
        >
          {actionError}
        </div>
      ) : null}

      {downloadNote ? (
        <div
          role="status"
          className="forma-mono border-t border-[var(--forma-border-subtle)] bg-[var(--forma-surface)] px-3 py-1.5 text-[11px] font-semibold text-[var(--forma-success)]"
        >
          ✓ {downloadNote}
        </div>
      ) : null}

      <div className="flex items-center justify-end gap-2 border-t border-[var(--forma-border)] bg-[var(--forma-surface-alt)] px-3 py-2">
        <button
          type="button"
          onClick={handleCopy}
          className="forma-interactive forma-mono bg-[var(--forma-surface)] px-3 py-1.5 text-[11px] font-bold uppercase text-[var(--forma-fg)]"
        >
          {copied ? "COPIED ✓" : actionError ? "RETRY COPY" : "COPY SNIPPET"}
        </button>
        <button
          type="button"
          onClick={handleDownload}
          className="forma-interactive forma-mono bg-[var(--forma-accent)] px-3 py-1.5 text-[11px] font-bold uppercase text-[var(--forma-accent-fg)]"
        >
          DOWNLOAD .{format.toUpperCase()}
        </button>
      </div>
    </div>
  );
}
