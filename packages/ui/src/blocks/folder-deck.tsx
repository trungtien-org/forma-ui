/**
 * @registry
 * name="folder-deck"
 * type="block"
 * title="FolderDeck"
 * description="Numbered Swiss physical archive dossier tabs with crisp stacked folder index switching."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";

export interface FolderTabItem {
  id: string;
  code: string;
  title: string;
  summary: string;
  meta: string;
}

export interface FolderDeckProps extends React.HTMLAttributes<HTMLDivElement> {
  folders?: FolderTabItem[];
}

const DEFAULT_FOLDERS: FolderTabItem[] = [
  {
    id: "f1",
    code: "DOS-01",
    title: "SWISS RASTER SPEC",
    summary: "12-column mathematical grid system with 4px vertical rhythm, 1px hairline borders, and zero ornamental blur.",
    meta: "REV 2.0 · ZÜRICH",
  },
  {
    id: "f2",
    code: "DOS-02",
    title: "BAUHAUS GEOMETRY",
    summary: "Kandinsky primary color-shape triad (Yellow Triangle, Red Square, Blue Circle) applied to telemetry matrices.",
    meta: "REV 2.0 · DESSAU",
  },
  {
    id: "f3",
    code: "DOS-03",
    title: "TUI KEYBINDINGS",
    summary: "Bloomberg & Ratatui inspired keyboard navigation: [⌘K] palette, [J/K] row stepping, [G] grid inspector.",
    meta: "REV 2.0 · TERMINAL",
  },
];

export function FolderDeck({
  folders = DEFAULT_FOLDERS,
  className,
  ...props
}: FolderDeckProps) {
  const { playSound } = useForma();
  const [activeId, setActiveId] = React.useState(folders[0]?.id ?? "");
  const active = folders.find((f) => f.id === activeId) ?? folders[0];

  return (
    <div className={cn("flex flex-col", className)} {...props}>
      <div className="flex flex-wrap items-end gap-1">
        {folders.map((folder) => {
          const isAct = folder.id === active?.id;
          return (
            <button
              key={folder.id}
              type="button"
              onClick={() => {
                playSound("keyClick");
                setActiveId(folder.id);
              }}
              className={cn(
                "forma-mono cursor-pointer border-x-[var(--forma-border-width)] border-t-[var(--forma-border-width)] border-[var(--forma-border)] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.08em] transition-colors",
                isAct
                  ? "bg-[var(--forma-surface)] text-[var(--forma-fg)] -mb-[var(--forma-border-width)] pb-2 z-10"
                  : "bg-[var(--forma-surface-alt)] text-[var(--forma-muted)] hover:text-[var(--forma-fg)]",
              )}
            >
              <span className="text-[var(--forma-accent)] mr-1.5">{folder.code}</span>
              <span>{folder.title}</span>
            </button>
          );
        })}
      </div>

      {active ? (
        <div className="forma-frame flex flex-col gap-3 bg-[var(--forma-surface)] p-5">
          <div className="forma-mono flex items-center justify-between text-[10px] font-bold uppercase text-[var(--forma-muted)]">
            <span>ARCHIVE FILE // {active.code}</span>
            <span className="text-[var(--forma-accent)]">{active.meta}</span>
          </div>
          <h4 className="forma-display text-xl font-bold text-[var(--forma-fg)]">
            {active.title}
          </h4>
          <p className="text-sm text-[var(--forma-muted)] leading-relaxed">
            {active.summary}
          </p>
        </div>
      ) : null}
    </div>
  );
}
