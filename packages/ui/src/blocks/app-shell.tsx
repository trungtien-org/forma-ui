/**
 * @registry
 * name="app-shell"
 * type="block"
 * title="AppShell"
 * description="12-column Swiss architectural application shell featuring a collapsible navigation rail, topbar, main canvas, and status footer."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";

export interface AppShellNavItem {
  id: string;
  code: string;
  label: string;
}

export interface AppShellProps extends React.HTMLAttributes<HTMLDivElement> {
  brand?: string;
  navItems?: AppShellNavItem[];
  activeNav?: string;
  onSelectNav?: (id: string) => void;
  statusRight?: string;
}

const DEFAULT_NAV: AppShellNavItem[] = [
  { id: "dash", code: "01", label: "Overview" },
  { id: "nodes", code: "02", label: "Cluster Nodes" },
  { id: "trace", code: "03", label: "Agent Trace" },
  { id: "tokens", code: "04", label: "Design Tokens" },
];

export function AppShell({
  brand = "FORMA CONSOLE",
  navItems = DEFAULT_NAV,
  activeNav,
  onSelectNav,
  statusRight = "GRID 12C · OK",
  children,
  className,
  ...props
}: AppShellProps) {
  const { playSound } = useForma();
  const [collapsed, setCollapsed] = React.useState(false);
  const [internalNav, setInternalNav] = React.useState(navItems[0]?.id ?? "dash");
  const currentNav = activeNav ?? internalNav;

  const choose = (id: string) => {
    playSound("keyClick");
    if (activeNav === undefined) setInternalNav(id);
    onSelectNav?.(id);
  };

  const activeItem = navItems.find((n) => n.id === currentNav) ?? navItems[0];

  return (
    <div
      className={cn(
        "forma-frame flex flex-col overflow-hidden bg-[var(--forma-surface)]",
        className,
      )}
      {...props}
    >
      <header className="forma-mono flex items-center justify-between gap-2 border-b border-[var(--forma-border)] bg-[var(--forma-surface-alt)] px-3 py-2 text-xs">
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Toggle sidebar"
            onClick={() => {
              playSound("keyClick");
              setCollapsed((c) => !c);
            }}
            className="forma-interactive bg-[var(--forma-surface)] px-2 py-0.5 text-[10px] font-bold"
          >
            {collapsed ? "»" : "«"}
          </button>
          <span className="font-bold uppercase tracking-[0.12em] text-[var(--forma-fg)]">
            {brand}
          </span>
        </div>
        <span className="text-[10px] font-bold text-[var(--forma-accent)]">
          ACTIVE: {activeItem?.code} / {activeItem?.label.toUpperCase()}
        </span>
      </header>

      <div className="grid grid-cols-12 min-h-[210px]">
        <aside
          className={cn(
            "border-r border-[var(--forma-border)] bg-[var(--forma-surface-alt)] flex flex-col divide-y divide-[var(--forma-border-subtle)]",
            collapsed ? "col-span-2 sm:col-span-1" : "col-span-4 sm:col-span-3",
          )}
        >
          {navItems.map((item) => {
            const isAct = item.id === currentNav;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => choose(item.id)}
                className={cn(
                  "forma-mono flex cursor-pointer items-center gap-2 px-2.5 py-2.5 text-left text-[11px] font-bold transition-colors",
                  isAct
                    ? "bg-[var(--forma-fg)] text-[var(--forma-bg)]"
                    : "text-[var(--forma-fg)] hover:bg-[var(--forma-surface)]",
                )}
              >
                <span className={cn("shrink-0", !isAct && "text-[var(--forma-accent)]")}>
                  {item.code}
                </span>
                {!collapsed ? <span className="truncate">{item.label}</span> : null}
              </button>
            );
          })}
        </aside>

        <div
          className={cn(
            "p-4 bg-[var(--forma-bg)]",
            collapsed ? "col-span-10 sm:col-span-11" : "col-span-8 sm:col-span-9",
          )}
        >
          {children ?? (
            <div className="flex flex-col gap-2">
              <div className="forma-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--forma-accent)]">
                VIEWPORT · {activeItem?.code}
              </div>
              <div className="forma-display text-lg font-bold text-[var(--forma-fg)]">
                {activeItem?.label}
              </div>
              <p className="text-xs text-[var(--forma-muted)] leading-relaxed">
                12-column mathematical application frame with persistent left rail, hairline dividers, and collapsible density.
              </p>
            </div>
          )}
        </div>
      </div>

      <footer className="forma-mono flex items-center justify-between border-t border-[var(--forma-border)] bg-[var(--forma-fg)] px-3 py-1 text-[10px] font-bold text-[var(--forma-bg)]">
        <span>SHELL :: {currentNav.toUpperCase()}</span>
        <span>{statusRight}</span>
      </footer>
    </div>
  );
}
