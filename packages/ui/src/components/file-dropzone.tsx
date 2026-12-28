/**
 * @registry
 * name="file-dropzone"
 * type="ui"
 * title="FileDropzone"
 * description="Coordinate-grid drag-and-drop intake zone with file type badges, byte formatting, and removable queue."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";

export interface DroppedFileMeta {
  id: string;
  name: string;
  size: number;
  type: string;
}

export interface FileDropzoneProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  accept?: string;
  multiple?: boolean;
  maxSizeMb?: number;
  files?: DroppedFileMeta[];
  onFilesChange?: (files: DroppedFileMeta[]) => void;
  title?: string;
  hint?: string;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function FileDropzone({
  accept,
  multiple = true,
  maxSizeMb = 25,
  files: controlledFiles,
  onFilesChange,
  title = "DROP FILES ON GRID OR CLICK TO BROWSE",
  hint = "SVG · JSON · CSV · PDF",
  className,
  ...props
}: FileDropzoneProps) {
  const { playSound } = useForma();
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = React.useState(false);
  const [internalFiles, setInternalFiles] = React.useState<DroppedFileMeta[]>([
    { id: "sample-1", name: "swiss-grid-spec.svg", size: 18420, type: "image/svg+xml" },
  ]);

  const files = controlledFiles ?? internalFiles;

  const updateFiles = (next: DroppedFileMeta[]) => {
    if (controlledFiles === undefined) setInternalFiles(next);
    onFilesChange?.(next);
  };

  const ingest = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    playSound("confirm");
    const added: DroppedFileMeta[] = Array.from(fileList)
      .filter((f) => f.size <= maxSizeMb * 1024 * 1024)
      .map((f, idx) => ({
        id: `${f.name}-${f.size}-${Date.now()}-${idx}`,
        name: f.name,
        size: f.size,
        type: f.type || "application/octet-stream",
      }));
    updateFiles(multiple ? [...files, ...added] : added.slice(0, 1));
  };

  const removeFile = (id: string) => {
    playSound("keyClick");
    updateFiles(files.filter((f) => f.id !== id));
  };

  return (
    <div className={cn("flex flex-col gap-3", className)} {...props}>
      <div
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          ingest(e.dataTransfer.files);
        }}
        className={cn(
          "relative cursor-pointer border-2 border-dashed p-6 text-center transition-colors",
          dragging
            ? "border-[var(--forma-accent)] bg-[var(--forma-surface-alt)]"
            : "border-[var(--forma-border)] bg-[var(--forma-surface)] hover:bg-[var(--forma-surface-alt)]",
        )}
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--forma-grid-baseline) 1px, transparent 1px), linear-gradient(to bottom, var(--forma-grid-baseline) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          className="hidden"
          onChange={(e) => ingest(e.target.files)}
        />
        <div className="forma-mono mx-auto mb-2 flex h-9 w-9 items-center justify-center border border-[var(--forma-border)] bg-[var(--forma-fg)] text-sm font-bold text-[var(--forma-bg)]">
          +
        </div>
        <div className="forma-mono text-xs font-bold uppercase tracking-[0.08em] text-[var(--forma-fg)]">
          {title}
        </div>
        <div className="forma-mono mt-1 text-[10px] uppercase tracking-[0.1em] text-[var(--forma-muted)]">
          {hint} · MAX {maxSizeMb}MB
        </div>
      </div>

      {files.length > 0 ? (
        <ul className="divide-y divide-[var(--forma-border-subtle)] border border-[var(--forma-border)] bg-[var(--forma-surface)]">
          {files.map((f, idx) => (
            <li
              key={f.id}
              className="forma-mono flex items-center justify-between gap-3 px-3 py-2 text-xs"
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-[10px] font-bold text-[var(--forma-accent)]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="truncate font-semibold text-[var(--forma-fg)]">
                  {f.name}
                </span>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="forma-tabular text-[10px] text-[var(--forma-muted)]">
                  {formatBytes(f.size)}
                </span>
                <button
                  type="button"
                  aria-label={`Remove ${f.name}`}
                  onClick={() => removeFile(f.id)}
                  className="cursor-pointer text-[11px] font-bold text-[var(--forma-danger)] hover:underline"
                >
                  [×]
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
