/**
 * @registry
 * name="data-flow"
 * type="block"
 * title="DataFlow"
 * description="90-degree Manhattan orthogonal Swiss architecture topology diagram with selectable nodes and live edge telemetry."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";

export interface DataFlowNode {
  id: string;
  code: string;
  label: string;
  meta: string;
  x: number; // grid column 0..520
  y: number; // grid row 0..220
  tone?: "accent" | "default" | "success" | "secondary";
}

export interface DataFlowEdge {
  from: string;
  to: string;
  label?: string;
}

export interface DataFlowProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  nodes?: DataFlowNode[];
  edges?: DataFlowEdge[];
}

const DEFAULT_NODES: DataFlowNode[] = [
  { id: "ingest", code: "01", label: "INGEST API", meta: "12.4k/s", x: 16, y: 78, tone: "accent" },
  { id: "queue", code: "02", label: "EVENT BUS", meta: "0.8ms", x: 226, y: 24, tone: "default" },
  { id: "cache", code: "03", label: "EDGE CACHE", meta: "99.2% HIT", x: 226, y: 132, tone: "secondary" },
  { id: "worker", code: "04", label: "AGENT CORE", meta: "48 PODS", x: 436, y: 78, tone: "success" },
];

const DEFAULT_EDGES: DataFlowEdge[] = [
  { from: "ingest", to: "queue", label: "gRPC" },
  { from: "ingest", to: "cache", label: "READ" },
  { from: "queue", to: "worker", label: "STREAM" },
  { from: "cache", to: "worker", label: "SYNC" },
];

export function DataFlow({
  title = "ORTHOGONAL ARCHITECTURE FLOW · 90° MANHATTAN",
  nodes = DEFAULT_NODES,
  edges = DEFAULT_EDGES,
  className,
  ...props
}: DataFlowProps) {
  const { playSound } = useForma();
  const [selectedId, setSelectedId] = React.useState<string>(nodes[0]?.id ?? "");

  const nodeMap = React.useMemo(
    () => new Map(nodes.map((n) => [n.id, n])),
    [nodes],
  );
  const activeNode = nodeMap.get(selectedId) ?? nodes[0];

  const W = 132;
  const H = 56;

  return (
    <div
      className={cn("forma-frame flex flex-col bg-[var(--forma-surface)]", className)}
      {...props}
    >
      <div className="forma-mono flex items-center justify-between gap-2 border-b border-[var(--forma-border)] bg-[var(--forma-surface-alt)] px-3 py-2 text-[11px] font-bold uppercase tracking-[0.1em]">
        <span>{title}</span>
        <span className="text-[var(--forma-accent)]">
          {nodes.length} NODES · {edges.length} LINKS
        </span>
      </div>

      <div
        className="relative overflow-x-auto p-4"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--forma-grid-baseline) 1px, transparent 1px), linear-gradient(to bottom, var(--forma-grid-baseline) 1px, transparent 1px)",
          backgroundSize: "16px 16px",
        }}
      >
        <svg
          viewBox="0 0 584 212"
          className="mx-auto h-auto w-full max-w-full min-w-[320px] sm:min-w-[460px]"
          style={{ maxWidth: "780px" }}
          role="img"
          aria-label={title}
        >
          {edges.map((edge, idx) => {
            const from = nodeMap.get(edge.from);
            const to = nodeMap.get(edge.to);
            if (!from || !to) return null;
            const x1 = from.x + W;
            const y1 = from.y + H / 2;
            const x2 = to.x;
            const y2 = to.y + H / 2;
            const midX = Math.round((x1 + x2) / 2);
            const isHighlighted =
              edge.from === selectedId || edge.to === selectedId;
            return (
              <g key={`${edge.from}-${edge.to}-${idx}`}>
                <path
                  d={`M ${x1} ${y1} H ${midX} V ${y2} H ${x2}`}
                  fill="none"
                  stroke={
                    isHighlighted
                      ? "var(--forma-accent)"
                      : "var(--forma-border)"
                  }
                  strokeWidth={isHighlighted ? 2.5 : 1.5}
                />
                <polygon
                  points={`${x2},${y2} ${x2 - 6},${y2 - 4} ${x2 - 6},${y2 + 4}`}
                  fill={
                    isHighlighted
                      ? "var(--forma-accent)"
                      : "var(--forma-border)"
                  }
                />
                {edge.label ? (
                  <g transform={`translate(${midX}, ${(y1 + y2) / 2})`}>
                    <rect
                      x="-22"
                      y="-8"
                      width="44"
                      height="16"
                      fill="var(--forma-surface)"
                      stroke="var(--forma-border)"
                      strokeWidth="1"
                    />
                    <text
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize="8"
                      fontWeight="700"
                      fontFamily="var(--forma-font-mono)"
                      fill="var(--forma-fg)"
                    >
                      {edge.label}
                    </text>
                  </g>
                ) : null}
              </g>
            );
          })}

          {nodes.map((node) => {
            const isActive = node.id === selectedId;
            const barFill =
              node.tone === "accent"
                ? "var(--forma-accent)"
                : node.tone === "success"
                  ? "var(--forma-success)"
                  : node.tone === "secondary"
                    ? "var(--forma-secondary)"
                    : "var(--forma-fg)";
            return (
              <g
                key={node.id}
                transform={`translate(${node.x}, ${node.y})`}
                onClick={() => {
                  playSound("keyClick");
                  setSelectedId(node.id);
                }}
                className="cursor-pointer"
              >
                <rect
                  width={W}
                  height={H}
                  fill="var(--forma-surface)"
                  stroke={isActive ? "var(--forma-accent)" : "var(--forma-border)"}
                  strokeWidth={isActive ? 2.5 : 1.5}
                />
                <rect width="6" height={H} fill={barFill} />
                <text
                  x="14"
                  y="18"
                  fontSize="9"
                  fontWeight="700"
                  fontFamily="var(--forma-font-mono)"
                  fill="var(--forma-accent)"
                >
                  {node.code}
                </text>
                <text
                  x="14"
                  y="33"
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="var(--forma-font-mono)"
                  fill="var(--forma-fg)"
                >
                  {node.label}
                </text>
                <text
                  x="14"
                  y="47"
                  fontSize="9"
                  fontFamily="var(--forma-font-mono)"
                  fill="var(--forma-muted)"
                >
                  {node.meta}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {activeNode ? (
        <div className="forma-mono flex flex-wrap items-center justify-between gap-2 border-t border-[var(--forma-border)] bg-[var(--forma-surface-alt)] px-3 py-2 text-[11px]">
          <span>
            ACTIVE NODE:{" "}
            <strong className="text-[var(--forma-accent)]">
              [{activeNode.code}] {activeNode.label}
            </strong>
          </span>
          <span className="text-[var(--forma-muted)]">
            TELEMETRY: {activeNode.meta} · CLICK ANY NODE TO TRACE EDGES
          </span>
        </div>
      ) : null}
    </div>
  );
}
