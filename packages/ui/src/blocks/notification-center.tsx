/**
 * @registry
 * name="notification-center"
 * type="block"
 * title="NotificationCenter"
 * description="Filterable Swiss operational notification hub with unread badge counter, severity tags, and mark-all-read control."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";

export interface NotificationItem {
  id: string;
  title: string;
  detail: string;
  time: string;
  severity: "info" | "success" | "warn" | "danger";
  read: boolean;
}

export interface NotificationCenterProps
  extends React.HTMLAttributes<HTMLDivElement> {
  initialItems?: NotificationItem[];
}

const DEFAULT_NOTIFICATIONS: NotificationItem[] = [
  { id: "n1", title: "Registry v2.0 Published", detail: "104 items compiled and deployed to GitHub Pages.", time: "2m ago", severity: "success", read: false },
  { id: "n2", title: "AP-South Latency Spike", detail: "p99 briefly reached 42ms; auto-mitigated.", time: "14m ago", severity: "warn", read: false },
  { id: "n3", title: "MCP Schema Updated", detail: "stdio server synced with 21 new Base UI primitives.", time: "1h ago", severity: "info", read: true },
];

export function NotificationCenter({
  initialItems = DEFAULT_NOTIFICATIONS,
  className,
  ...props
}: NotificationCenterProps) {
  const { playSound } = useForma();
  const [items, setItems] = React.useState<NotificationItem[]>(initialItems);
  const [onlyUnread, setOnlyUnread] = React.useState(false);

  const unreadCount = items.filter((i) => !i.read).length;
  const visible = onlyUnread ? items.filter((i) => !i.read) : items;

  const markRead = (id: string) => {
    playSound("keyClick");
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, read: true } : i)),
    );
  };

  const markAllRead = () => {
    playSound("confirm");
    setItems((prev) => prev.map((i) => ({ ...i, read: true })));
  };

  const severityBar = (s: NotificationItem["severity"]) => {
    switch (s) {
      case "success":
        return "bg-[var(--forma-success)]";
      case "warn":
        return "bg-[var(--forma-warning)]";
      case "danger":
        return "bg-[var(--forma-danger)]";
      default:
        return "bg-[var(--forma-info)]";
    }
  };

  return (
    <div
      className={cn("forma-frame flex flex-col bg-[var(--forma-surface)]", className)}
      {...props}
    >
      <div className="forma-mono flex flex-wrap items-center justify-between gap-2 border-b border-[var(--forma-border)] bg-[var(--forma-surface-alt)] px-4 py-2.5">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em]">
          <span>NOTIFICATIONS</span>
          <span className="forma-tabular bg-[var(--forma-accent)] px-1.5 py-0.5 text-[11px] text-[var(--forma-accent-fg)]">
            {unreadCount} UNREAD
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setOnlyUnread((v) => !v)}
            className={cn(
              "cursor-pointer border border-[var(--forma-border)] px-2 py-0.5 text-[11px] font-bold uppercase",
              onlyUnread
                ? "bg-[var(--forma-fg)] text-[var(--forma-bg)]"
                : "bg-[var(--forma-surface)] text-[var(--forma-fg)]",
            )}
          >
            {onlyUnread ? "UNREAD ONLY" : "ALL"}
          </button>
          <button
            type="button"
            onClick={markAllRead}
            className="cursor-pointer border border-[var(--forma-border)] bg-[var(--forma-surface)] px-2 py-0.5 text-[11px] font-bold uppercase text-[var(--forma-fg)] hover:bg-[var(--forma-fg)] hover:text-[var(--forma-bg)]"
          >
            MARK ALL ✓
          </button>
        </div>
      </div>

      <div className="divide-y divide-[var(--forma-border-subtle)]">
        {visible.length === 0 ? (
          <div className="forma-mono py-6 text-center text-xs text-[var(--forma-muted)]">
            ALL CLEAR · ZERO UNREAD ALERTS
          </div>
        ) : (
          visible.map((item) => (
            <div
              key={item.id}
              className={cn(
                "relative flex items-start justify-between gap-3 px-4 py-3 pl-5",
                !item.read && "bg-[var(--forma-surface-alt)]/55",
              )}
            >
              <span
                aria-hidden="true"
                className={cn("absolute inset-y-0 left-0 w-1.5", severityBar(item.severity))}
              />
              <div className="flex flex-col gap-0.5 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[var(--forma-fg)]">
                    {item.title}
                  </span>
                  {!item.read ? (
                    <span className="h-1.5 w-1.5 bg-[var(--forma-accent)]" />
                  ) : null}
                </div>
                <p className="text-xs text-[var(--forma-muted)]">{item.detail}</p>
              </div>
              <div className="forma-mono flex flex-col items-end gap-1 shrink-0">
                <span className="text-[11px] text-[var(--forma-muted)]">{item.time}</span>
                {!item.read ? (
                  <button
                    type="button"
                    onClick={() => markRead(item.id)}
                    className="cursor-pointer text-[11px] font-bold text-[var(--forma-accent)] hover:underline"
                  >
                    ACK
                  </button>
                ) : null}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
