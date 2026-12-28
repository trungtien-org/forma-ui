/**
 * @registry
 * name="template-ops-splitflap"
 * type="block"
 * title="TemplateOpsSplitFlap"
 * description="Full-app Realtime Flight & Cloud Deploy Split-Flap Operations Board template with Vestaboard schedule, SBB clock (1x/6x cycle), live deploy triggers, and status ticker."
 * dependencies=""
 * registryDependencies="forma-provider, split-flap-board, swiss-railway-clock, data-ticker-bar, metric-specimen, button, badge"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { SplitFlapBoard } from "./split-flap-board";
import { SwissRailwayClock } from "./swiss-railway-clock";
import { DataTickerBar } from "./data-ticker-bar";
import { MetricSpecimen } from "./metric-specimen";
import { Button } from "../components/button";
import { Badge } from "../components/badge";

const OPS_SCENES: Record<
  "nominal" | "deploying" | "incident",
  { header: string; lines: string[]; status: string; statusVi: string }
> = {
  nominal: {
    header: "FORMA GLOBAL OPS · ALL REGIONS NOMINAL",
    status: "ALL SYSTEMS GREEN",
    statusVi: "TOÀN BỘ HỆ THỐNG ỔN ĐỊNH",
    lines: [
      "◆ ZRH-01  API   12MS  ",
      "◆ SGN-02  EDGE  09MS  ",
      "◆ NRT-03  CDN   14MS  ",
      "● BUILD   V1.0  PASS  ",
      "  UPTIME  99.998% OK  ",
    ],
  },
  deploying: {
    header: "ROLLING DEPLOY · RELEASE V1.1.0",
    status: "ROLLING CANARY 64%",
    statusVi: "ĐANG TRIỂN KHAI CANARY 64%",
    lines: [
      "▲ ZRH-01  SYNC  64%   ",
      "◆ SGN-02  LIVE  V1.1  ",
      "▲ NRT-03  DRAIN WAIT  ",
      "● REGISTRY 48/48 OK   ",
      "  ZERO DOWNTIME MODE  ",
    ],
  },
  incident: {
    header: "PRIORITY ALERT · FAILOVER ENGAGED",
    status: "AUTO-FAILOVER ACTIVE",
    statusVi: "CHUYỂN MẠCH DỰ PHÒNG ĐANG CHẠY",
    lines: [
      "■ FRA-04  DEGRADED    ",
      "◆ ZRH-01  PRIMARY OK  ",
      "▲ REROUTE 100% ACTIVE ",
      "● P99 LAT 24MS STABLE ",
      "  MITIGATION COMPLETE ",
    ],
  },
};

export interface TemplateOpsSplitFlapProps {
  locale?: "en" | "vi";
  className?: string;
}

export function TemplateOpsSplitFlap({
  locale = "en",
  className,
}: TemplateOpsSplitFlapProps) {
  const [scene, setScene] = React.useState<"nominal" | "deploying" | "incident">("nominal");
  const [fastClock, setFastClock] = React.useState(false);
  const current = OPS_SCENES[scene];

  return (
    <div className={cn("forma-frame bg-[var(--forma-bg)] overflow-hidden flex flex-col", className)}>
      <DataTickerBar
        inverted
        items={[
          { label: "ZRH-01", value: "12ms", delta: "OK", tone: "up" },
          { label: "SGN-02", value: "9ms", delta: "-2ms", tone: "up" },
          { label: "DEPLOY", value: "v1.0.0", delta: "GREEN", tone: "up" },
          { label: "SBB PULSE", value: "58.5s + 1.5s", delta: "SYNC", tone: "neutral" },
          { label: "ERR RATE", value: "0.002%", delta: "NOMINAL", tone: "up" },
        ]}
      />

      <div className="p-5 sm:p-6 flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Badge
              variant={
                scene === "incident"
                  ? "danger"
                  : scene === "deploying"
                    ? "warning"
                    : "success"
              }
              dot
            >
              {locale === "vi" ? current.statusVi : current.status}
            </Badge>
            <span className="forma-mono text-xs text-[var(--forma-muted)]">
              LIVE SOLARI DISPATCH
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <Button
              size="sm"
              variant={scene === "nominal" ? "primary" : "outline"}
              onClick={() => setScene("nominal")}
            >
              {locale === "vi" ? "Ổn định" : "Nominal"}
            </Button>
            <Button
              size="sm"
              variant={scene === "deploying" ? "primary" : "outline"}
              onClick={() => setScene("deploying")}
            >
              {locale === "vi" ? "Triển khai" : "Deploy"}
            </Button>
            <Button
              size="sm"
              variant={scene === "incident" ? "danger" : "outline"}
              onClick={() => setScene("incident")}
            >
              {locale === "vi" ? "Sự cố" : "Failover"}
            </Button>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => setFastClock((v) => !v)}
            >
              {fastClock ? "CLOCK 6×" : "CLOCK 1×"}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
          <div className="xl:col-span-8">
            <SplitFlapBoard
              lines={current.lines}
              columns={22}
              rows={5}
              transition="wave"
              header={current.header}
              footer="SYNCED WITH SBB MASTER PULSE"
            />
          </div>
          <div className="xl:col-span-4 flex flex-col items-center gap-4">
            <SwissRailwayClock
              size={180}
              station="UTC+7 · OPS"
              speed={fastClock ? 6 : 1}
              className="w-full"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <MetricSpecimen
            index="01"
            label={locale === "vi" ? "LƯU LƯỢNG EDGE" : "EDGE THROUGHPUT"}
            value="48.2K"
            unit="REQ/S"
            delta="+8.4%"
            tone="up"
            series={[30, 34, 38, 41, 44, 42, 46, 48, 47, 48.2]}
          />
          <MetricSpecimen
            index="02"
            label={locale === "vi" ? "ĐỘ TRỄ P99" : "GLOBAL P99"}
            value="11.4"
            unit="MS"
            delta="-1.8ms"
            tone="up"
            series={[16, 15, 14.5, 14, 13.2, 12.8, 12.1, 11.8, 11.5, 11.4]}
          />
          <MetricSpecimen
            index="03"
            label={locale === "vi" ? "SẴN SÀNG SLA" : "AVAILABILITY"}
            value="99.99"
            unit="%"
            delta="SLA OK"
            tone="neutral"
            series={[99.9, 99.95, 99.98, 99.99, 99.99, 99.99, 99.99]}
          />
        </div>
      </div>
    </div>
  );
}
