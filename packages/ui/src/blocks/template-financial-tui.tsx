/**
 * @registry
 * name="template-financial-tui"
 * type="block"
 * title="TemplateFinancialTui"
 * description="Full-app High-Density Financial & DevOps TUI Terminal template with keyboard-navigable IndexTable, multi-pane embedded TuiPanes, live log stream, and persistent TuiStatusBar."
 * dependencies=""
 * registryDependencies="forma-provider, index-table, tui-pane, tui-status-bar, badge, button"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { IndexTable, type IndexTableColumn } from "./index-table";
import { TuiPane } from "./tui-pane";
import { TuiStatusBar } from "./tui-status-bar";
import { Badge } from "../components/badge";
import { Button } from "../components/button";

interface NodeRow extends Record<string, unknown> {
  symbol: string;
  cluster: string;
  priceOrCpu: string;
  change: string;
  latencyMs: number;
  state: "LIVE" | "WARN" | "SYNC";
}

const INITIAL_ROWS: NodeRow[] = [
  { symbol: "ZRH-CORE", cluster: "eu-central", priceOrCpu: "42.8%", change: "+1.4%", latencyMs: 8, state: "LIVE" },
  { symbol: "SGN-EDGE", cluster: "ap-south", priceOrCpu: "31.2%", change: "-0.8%", latencyMs: 11, state: "LIVE" },
  { symbol: "TYO-MESH", cluster: "ap-east", priceOrCpu: "78.4%", change: "+6.2%", latencyMs: 19, state: "WARN" },
  { symbol: "NYC-FEED", cluster: "us-east", priceOrCpu: "55.0%", change: "+0.3%", latencyMs: 14, state: "LIVE" },
  { symbol: "FRA-VAULT", cluster: "eu-west", priceOrCpu: "24.1%", change: "-2.1%", latencyMs: 9, state: "SYNC" },
  { symbol: "LDN-GATE", cluster: "eu-north", priceOrCpu: "49.6%", change: "+0.9%", latencyMs: 12, state: "LIVE" },
];

export interface TemplateFinancialTuiProps {
  locale?: "en" | "vi";
  className?: string;
}

export function TemplateFinancialTui({
  locale = "en",
  className,
}: TemplateFinancialTuiProps) {
  const [selected, setSelected] = React.useState<NodeRow>(INITIAL_ROWS[0]);
  const [logs, setLogs] = React.useState<string[]>([
    "[15:14:01] ZRH-CORE heartbeat ack 8ms · checksum verified",
    "[15:14:04] SGN-EDGE ingress balanced · 48,120 req/s nominal",
    "[15:14:09] TYO-MESH cpu threshold 78.4% · autoscaler armed",
    "[15:14:12] FRA-VAULT snapshot replica synced · zero drift",
  ]);

  const appendLog = (msg: string) => {
    const stamp = new Date().toTimeString().slice(0, 8);
    setLogs((prev) => [`[${stamp}] ${msg}`, ...prev].slice(0, 8));
  };

  const columns: IndexTableColumn<NodeRow>[] = [
    { key: "symbol", header: locale === "vi" ? "MÃ NODE" : "NODE / TICKER" },
    { key: "cluster", header: locale === "vi" ? "VÙNG" : "REGION" },
    { key: "priceOrCpu", header: "LOAD", align: "right" },
    { key: "change", header: "DELTA", align: "right" },
    {
      key: "latencyMs",
      header: "P99",
      align: "right",
      render: (row) => `${row.latencyMs}ms`,
    },
    {
      key: "state",
      header: locale === "vi" ? "TRẠNG THÁI" : "STATE",
      render: (row) => (
        <Badge
          variant={
            row.state === "WARN"
              ? "warning"
              : row.state === "SYNC"
                ? "tertiary"
                : "success"
          }
        >
          {row.state}
        </Badge>
      ),
    },
  ];

  return (
    <div className={cn("forma-frame bg-[var(--forma-bg)] p-4 flex flex-col gap-4", className)}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-7">
          <IndexTable
            title={
              locale === "vi"
                ? "BẢNG GIÁM SÁT CLUSTER THỜI GIAN THỰC"
                : "CLUSTER TELEMETRY MATRIX"
            }
            columns={columns}
            rows={INITIAL_ROWS}
            rowKey={(r) => r.symbol}
            onRowSelect={(row) => {
              setSelected(row);
              appendLog(`INSPECT ${row.symbol} (${row.cluster}) · p99=${row.latencyMs}ms`);
            }}
          />
        </div>

        <div className="lg:col-span-5 flex flex-col gap-4">
          <TuiPane
            title={
              locale === "vi"
                ? `CHI TIẾT · ${selected.symbol}`
                : `INSPECTOR · ${selected.symbol}`
            }
            index="P1"
            shortcut="[I]"
            active
            meta={selected.cluster}
          >
            <div className="grid grid-cols-2 gap-3 forma-mono text-xs mb-3">
              <div className="forma-panel p-2.5">
                <div className="text-[11px] text-[var(--forma-muted)]">LOAD</div>
                <div className="text-lg font-bold text-[var(--forma-fg)]">
                  {selected.priceOrCpu}
                </div>
              </div>
              <div className="forma-panel p-2.5">
                <div className="text-[11px] text-[var(--forma-muted)]">P99 LATENCY</div>
                <div className="text-lg font-bold text-[var(--forma-accent)]">
                  {selected.latencyMs} ms
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                size="sm"
                variant="primary"
                shortcut="R"
                onClick={() =>
                  appendLog(`PING ${selected.symbol} -> PONG ${selected.latencyMs}ms`)
                }
              >
                {locale === "vi" ? "KIỂM TRA PING" : "PROBE NODE"}
              </Button>
              <Button
                size="sm"
                variant="outline"
                shortcut="D"
                onClick={() =>
                  appendLog(`DRAIN QUEUED FOR ${selected.symbol} · ZERO LOSS`)
                }
              >
                {locale === "vi" ? "XẢ HÀNG ĐỢI" : "DRAIN"}
              </Button>
            </div>
          </TuiPane>

          <TuiPane
            title={locale === "vi" ? "NHẬT KÝ SỰ KIỆN" : "EVENT STREAM"}
            index="P2"
            shortcut="[L]"
            meta={`${logs.length} LINES`}
          >
            <div className="forma-mono flex flex-col gap-1.5 text-[11px] leading-snug text-[var(--forma-fg)] max-h-40 overflow-y-auto">
              {logs.map((entry, idx) => (
                <div
                  key={`${entry}-${idx}`}
                  className={cn(
                    "truncate",
                    idx === 0 ? "text-[var(--forma-accent)] font-semibold" : "opacity-80",
                  )}
                >
                  {entry}
                </div>
              ))}
            </div>
          </TuiPane>
        </div>
      </div>

      <TuiStatusBar
        modeLabel="OPS-TUI"
        context={`cluster://${selected.cluster}/${selected.symbol}`}
        hints={[
          { keys: "J/K", label: locale === "vi" ? "Chọn dòng" : "Row" },
          { keys: "R", label: "Probe" },
          { keys: "/", label: locale === "vi" ? "Lọc" : "Filter" },
          { keys: "⌘K", label: locale === "vi" ? "Lệnh" : "Palette" },
        ]}
        rightTelemetry="MEM 142MB · 0 ERRORS"
      />
    </div>
  );
}
