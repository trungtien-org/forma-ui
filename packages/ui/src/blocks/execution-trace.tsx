/**
 * @registry
 * name="execution-trace"
 * type="block"
 * title="ExecutionTrace"
 * description="Bloomberg/TUI step-by-step agent execution waterfall showing millisecond spans, token metrics, and inspectable payloads."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface TraceSpan {
  id: string;
  step: string;
  kind: "llm" | "tool" | "verify";
  startMs: number;
  durationMs: number;
  tokens: number;
  payload: string;
}

export interface ExecutionTraceProps extends React.HTMLAttributes<HTMLDivElement> {
  traceId?: string;
  spans?: TraceSpan[];
}

const DEFAULT_SPANS: TraceSpan[] = [
  { id: "s1", step: "plan.decompose", kind: "llm", startMs: 0, durationMs: 320, tokens: 410, payload: "Split Wave 2 into 21 Base UI + 30 Blocks + 100% Web Showcase." },
  { id: "s2", step: "mcp.list_components", kind: "tool", startMs: 320, durationMs: 65, tokens: 120, payload: "Loaded 104 registry schemas from apps/web/public/r/registry.json." },
  { id: "s3", step: "ts.typecheck", kind: "verify", startMs: 385, durationMs: 490, tokens: 0, payload: "tsc --noEmit exited 0 across packages/ui, packages/cli, apps/web." },
  { id: "s4", step: "pw.visual_qa", kind: "verify", startMs: 875, durationMs: 410, tokens: 0, payload: "Captured 5 themes × Light/Dark + EN/VI + Mobile 390px." },
];

export function ExecutionTrace({
  traceId = "TRC-2026-8841",
  spans = DEFAULT_SPANS,
  className,
  ...props
}: ExecutionTraceProps) {
  const [selectedId, setSelectedId] = React.useState(spans[0]?.id ?? "");

  const totalMs = Math.max(
    1,
    ...spans.map((s) => s.startMs + s.durationMs),
  );
  const totalTokens = spans.reduce((acc, s) => acc + s.tokens, 0);
  const selected = spans.find((s) => s.id === selectedId) ?? spans[0];

  const kindColor = (k: TraceSpan["kind"]) =>
    k === "llm"
      ? "bg-[var(--forma-accent)]"
      : k === "tool"
        ? "bg-[var(--forma-secondary)]"
        : "bg-[var(--forma-success)]";

  return (
    <div
      className={cn("forma-frame flex flex-col bg-[var(--forma-surface)]", className)}
      {...props}
    >
      <div className="forma-mono forma-tabular flex flex-wrap items-center justify-between gap-2 border-b border-[var(--forma-border)] bg-[var(--forma-surface-alt)] px-4 py-2 text-[11px]">
        <span className="font-bold uppercase tracking-[0.1em] text-[var(--forma-fg)]">
          ┌─[ TRACE · {traceId} ]─┐
        </span>
        <span className="text-[var(--forma-muted)]">
          TOTAL {totalMs}ms · {totalTokens} TOK
        </span>
      </div>

      <div className="divide-y divide-[var(--forma-border-subtle)]">
        {spans.map((span, idx) => {
          const leftPct = (span.startMs / totalMs) * 100;
          const widthPct = Math.max(4, (span.durationMs / totalMs) * 100);
          const isSel = span.id === selectedId;
          return (
            <button
              key={span.id}
              type="button"
              onClick={() => setSelectedId(span.id)}
              className={cn(
                "forma-mono grid w-full cursor-pointer grid-cols-12 items-center gap-2 px-4 py-2 text-left text-[11px] transition-colors",
                isSel
                  ? "bg-[var(--forma-surface-alt)]"
                  : "hover:bg-[var(--forma-surface-alt)]/50",
              )}
            >
              <span className="col-span-5 sm:col-span-4 truncate font-bold text-[var(--forma-fg)]">
                {String(idx + 1).padStart(2, "0")} · {span.step}
              </span>
              <div className="col-span-5 sm:col-span-6 relative h-4 bg-[var(--forma-bg)] border border-[var(--forma-border-subtle)]">
                <span
                  style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                  className={cn("absolute inset-y-0", kindColor(span.kind))}
                />
              </div>
              <span className="col-span-2 text-right forma-tabular text-[11px] font-bold text-[var(--forma-muted)]">
                {span.durationMs}ms
              </span>
            </button>
          );
        })}
      </div>

      {selected ? (
        <div className="forma-mono border-t border-[var(--forma-border)] bg-[var(--forma-bg)] px-4 py-2.5 text-xs">
          <div className="mb-1 flex items-center justify-between text-[11px] text-[var(--forma-accent)] font-bold uppercase">
            <span>SPAN PAYLOAD · {selected.step}</span>
            <span>
              {selected.kind.toUpperCase()} · {selected.tokens} TOKENS
            </span>
          </div>
          <p className="text-[var(--forma-fg)]">{selected.payload}</p>
        </div>
      ) : null}
    </div>
  );
}
