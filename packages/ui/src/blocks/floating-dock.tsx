/**
 * @registry
 * name="floating-dock"
 * type="block"
 * title="FloatingDock"
 * description="Architectural floating quick-command dock with keyboard shortcut hints, active state bar, and tactile feedback."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";

export interface DockAction {
  id: string;
  label: string;
  shortcut: string;
  onSelect?: () => void;
}

export interface FloatingDockProps extends React.HTMLAttributes<HTMLDivElement> {
  actions?: DockAction[];
  activeId?: string;
}

const DEFAULT_ACTIONS: DockAction[] = [
  { id: "grid", label: "GRID", shortcut: "G" },
  { id: "cmd", label: "PALETTE", shortcut: "⌘K" },
  { id: "theme", label: "MOVEMENT", shortcut: "T" },
  { id: "export", label: "EXPORT", shortcut: "⌘E" },
];

export function FloatingDock({
  actions = DEFAULT_ACTIONS,
  activeId: controlledActive,
  className,
  ...props
}: FloatingDockProps) {
  const { playSound } = useForma();
  const [internalActive, setInternalActive] = React.useState(actions[0]?.id ?? "");
  const active = controlledActive ?? internalActive;

  return (
    <div
      role="toolbar"
      aria-label="Quick architectural dock"
      className={cn(
        "forma-frame inline-flex flex-wrap items-center gap-1 bg-[var(--forma-surface)] p-1.5",
        className,
      )}
      {...props}
    >
      {actions.map((act) => {
        const isAct = act.id === active;
        return (
          <button
            key={act.id}
            type="button"
            onClick={() => {
              playSound("keyClick");
              if (controlledActive === undefined) setInternalActive(act.id);
              act.onSelect?.();
            }}
            className={cn(
              "forma-interactive forma-mono inline-flex items-center gap-2 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.06em]",
              isAct
                ? "bg-[var(--forma-accent)] text-[var(--forma-accent-fg)]"
                : "bg-[var(--forma-surface-alt)] text-[var(--forma-fg)]",
            )}
          >
            <span>{act.label}</span>
            <span className="border border-current/40 px-1 py-0.25 text-[11px] leading-none">
              {act.shortcut}
            </span>
          </button>
        );
      })}
    </div>
  );
}
