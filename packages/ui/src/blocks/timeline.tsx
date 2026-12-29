/**
 * @registry
 * name="timeline"
 * type="block"
 * title="Timeline"
 * description="Swiss vertical grid-axis chronology with tabular ISO timestamps, status squares, and filterable operational milestones."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface TimelineEvent {
  id: string;
  time: string;
  code: string;
  title: string;
  detail: string;
  status?: "ok" | "active" | "warn" | "error";
}

export interface TimelineProps extends React.HTMLAttributes<HTMLDivElement> {
  events?: TimelineEvent[];
  title?: string;
}

const DEFAULT_EVENTS: TimelineEvent[] = [
  {
    id: "e1",
    time: "14:07:00",
    code: "DEPLOY",
    title: "Forma Registry v2.0 published to GitHub Pages",
    detail: "104 items compiled · SHA256 verified · zero drift.",
    status: "ok",
  },
  {
    id: "e2",
    time: "14:12:45",
    code: "AUDIT",
    title: "Playwright Visual QA across 5 movements × Light/Dark",
    detail: "Desktop 1440px and Mobile 390px verified with 0 horizontal overflow.",
    status: "active",
  },
  {
    id: "e3",
    time: "14:19:10",
    code: "LATENCY",
    title: "Edge cache warm-up on AP-Southeast node",
    detail: "Peak p99 briefly reached 41ms before stabilizing at 11ms.",
    status: "warn",
  },
];

export function Timeline({
  events = DEFAULT_EVENTS,
  title = "CHRONOLOGY · ISO AXIS",
  className,
  ...props
}: TimelineProps) {
  const statusColor = (s?: TimelineEvent["status"]) => {
    switch (s) {
      case "ok":
        return "bg-[var(--forma-success)]";
      case "warn":
        return "bg-[var(--forma-warning)]";
      case "error":
        return "bg-[var(--forma-danger)]";
      default:
        return "bg-[var(--forma-accent)]";
    }
  };

  return (
    <div
      className={cn("forma-frame bg-[var(--forma-surface)]", className)}
      {...props}
    >
      <div className="forma-mono border-b border-[var(--forma-border)] bg-[var(--forma-surface-alt)] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.12em]">
        {title}
      </div>
      <ol className="relative flex flex-col divide-y divide-[var(--forma-border-subtle)]">
        {events.map((ev, idx) => (
          <li
            key={ev.id}
            className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 px-4 py-3.5 items-start"
          >
            <div className="sm:col-span-3 forma-mono forma-tabular flex items-center gap-2 text-xs font-bold text-[var(--forma-muted)]">
              <span
                className={cn("inline-block h-2.5 w-2.5 shrink-0", statusColor(ev.status))}
              />
              <span>{ev.time}</span>
            </div>
            <div className="sm:col-span-9 flex flex-col gap-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="forma-mono border border-[var(--forma-border)] px-1.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--forma-fg)]">
                  {String(idx + 1).padStart(2, "0")} · {ev.code}
                </span>
                <span className="text-sm font-bold text-[var(--forma-fg)]">
                  {ev.title}
                </span>
              </div>
              <p className="text-xs text-[var(--forma-muted)] leading-relaxed">
                {ev.detail}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
