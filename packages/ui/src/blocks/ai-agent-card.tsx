/**
 * @registry
 * name="ai-agent-card"
 * type="block"
 * title="AiAgentCard"
 * description="Technical TUI/Swiss AI agent execution card displaying live status, collapsible thinking trace, tool calls, and stream output."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";

export type AgentRunStatus = "thinking" | "calling-tool" | "streaming" | "done";

export interface AgentToolCall {
  id: string;
  name: string;
  durationMs: number;
  status: "ok" | "running" | "error";
}

export interface AiAgentCardProps extends React.HTMLAttributes<HTMLDivElement> {
  agentName?: string;
  model?: string;
  status?: AgentRunStatus;
  thinkingSummary?: string;
  toolCalls?: AgentToolCall[];
  output?: string;
  tokens?: number;
}

const DEFAULT_TOOLS: AgentToolCall[] = [
  { id: "t1", name: "list_components({ category: 'blocks' })", durationMs: 42, status: "ok" },
  { id: "t2", name: "verify_showcase_coverage({ strict: true })", durationMs: 118, status: "ok" },
];

export function AiAgentCard({
  agentName = "FORMA-ARCHITECT-01",
  model = "GEMINI-NEON · STDIO MCP",
  status: initialStatus = "done",
  thinkingSummary = "Verified 12-column grid alignment, checked WCAG AAA contrast tokens across 5 movements, and generated deterministic shadcn registry JSON.",
  toolCalls = DEFAULT_TOOLS,
  output = "All 104 Forma UI registry items compiled cleanly. Zero pixel-art drift; Vietnamese diacritics locked to Be Vietnam Pro.",
  tokens = 1482,
  className,
  ...props
}: AiAgentCardProps) {
  const { playSound } = useForma();
  const [status, setStatus] = React.useState<AgentRunStatus>(initialStatus);
  const [showThinking, setShowThinking] = React.useState(true);

  const cycleRun = () => {
    playSound("keyClick");
    setStatus("thinking");
    window.setTimeout(() => setStatus("calling-tool"), 450);
    window.setTimeout(() => setStatus("streaming"), 900);
    window.setTimeout(() => {
      setStatus("done");
      playSound("confirm");
    }, 1400);
  };

  const badgeTone =
    status === "done"
      ? "bg-[var(--forma-success)] text-white"
      : "bg-[var(--forma-accent)] text-[var(--forma-accent-fg)]";

  return (
    <div
      className={cn("forma-frame flex flex-col bg-[var(--forma-surface)]", className)}
      {...props}
    >
      <div className="forma-mono flex flex-wrap items-center justify-between gap-2 border-b border-[var(--forma-border)] bg-[var(--forma-surface-alt)] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 bg-[var(--forma-accent)]" />
          <span className="text-xs font-bold uppercase tracking-[0.1em] text-[var(--forma-fg)]">
            {agentName}
          </span>
          <span className="text-[11px] text-[var(--forma-muted)] hidden sm:inline">
            // {model}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className={cn("px-2 py-0.5 text-[11px] font-bold uppercase", badgeTone)}>
            {status.toUpperCase()}
          </span>
          <button
            type="button"
            onClick={cycleRun}
            className="forma-interactive bg-[var(--forma-surface)] px-2 py-0.5 text-[11px] font-bold uppercase text-[var(--forma-fg)]"
          >
            ↻ REPLAY
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-3 p-4">
        <div className="border border-[var(--forma-border-subtle)] bg-[var(--forma-surface-alt)]">
          <button
            type="button"
            onClick={() => setShowThinking((v) => !v)}
            className="forma-mono flex w-full cursor-pointer items-center justify-between px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--forma-muted)] hover:text-[var(--forma-fg)]"
          >
            <span>THOUGHT TRACE · DETERMINISTIC</span>
            <span>{showThinking ? "▴ HIDE" : "▾ SHOW"}</span>
          </button>
          {showThinking ? (
            <p className="border-t border-[var(--forma-border-subtle)] px-3 py-2 text-xs text-[var(--forma-muted)] leading-relaxed">
              {thinkingSummary}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-1.5">
          <div className="forma-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--forma-muted)]">
            TOOL CALLS ({toolCalls.length})
          </div>
          {toolCalls.map((call) => (
            <div
              key={call.id}
              className="forma-mono flex items-center justify-between gap-3 border border-[var(--forma-border)] bg-[var(--forma-bg)] px-3 py-1.5 text-[11px]"
            >
              <span className="truncate font-semibold text-[var(--forma-fg)]">
                $ {call.name}
              </span>
              <span className="forma-tabular shrink-0 text-[11px] text-[var(--forma-success)] font-bold">
                {call.status.toUpperCase()} · {call.durationMs}ms
              </span>
            </div>
          ))}
        </div>

        <div className="border-l-4 border-[var(--forma-accent)] bg-[var(--forma-surface-alt)]/50 px-3 py-2.5 text-sm text-[var(--forma-fg)] leading-relaxed">
          {output}
        </div>
      </div>

      <div className="forma-mono forma-tabular flex items-center justify-between border-t border-[var(--forma-border-subtle)] bg-[var(--forma-surface-alt)] px-4 py-1.5 text-[11px] text-[var(--forma-muted)]">
        <span>TOKENS: {tokens.toLocaleString("en-US")}</span>
        <span>MODE: STRICT ZERO-DRIFT</span>
      </div>
    </div>
  );
}
