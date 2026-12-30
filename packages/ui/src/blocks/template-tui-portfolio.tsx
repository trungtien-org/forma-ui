/**
 * @registry
 * name="template-tui-portfolio"
 * type="block"
 * title="TemplateTuiPortfolio"
 * description="Full-app Terminal Portfolio template with interactive command shell (whoami, projects, stack, timeline, contact), project inspector pane, keyboard quick-tabs, and persistent TUI status bar."
 * dependencies=""
 * registryDependencies="forma-provider, tui-pane, tui-status-bar, badge, button"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { TuiPane } from "./tui-pane";
import { TuiStatusBar } from "./tui-status-bar";
import { Badge } from "../components/badge";
import { Button } from "../components/button";
import { useForma } from "../provider/FormaProvider";

type PortfolioTab = "projects" | "stack" | "timeline" | "contact";

interface PortfolioProject {
  id: string;
  code: string;
  name: string;
  role: string;
  year: string;
  status: "SHIPPED" | "ACTIVE" | "OSS";
  summaryEn: string;
  summaryVi: string;
  stack: string[];
  metrics: string;
  repo: string;
}

const PROJECTS: PortfolioProject[] = [
  {
    id: "forma",
    code: "PRJ-01",
    name: "forma-ui",
    role: "Design Systems Engineer",
    year: "2026",
    status: "OSS",
    summaryEn:
      "Multi-movement graphic design system spanning Swiss, Bauhaus, Neo-Brutal, TUI & Kinetic Poster with React 19 + Tailwind v4.",
    summaryVi:
      "Hệ thống thiết kế 5 trường phái đồ họa (Swiss, Bauhaus, Brutal, TUI, Poster) cho React 19 + Tailwind v4.",
    stack: ["React 19", "TypeScript", "Tailwind v4", "MCP", "Base UI"],
    metrics: "105 REGISTRY ITEMS · 5×2 THEMES",
    repo: "github.com/trungtien-org/forma-ui",
  },
  {
    id: "solari",
    code: "PRJ-02",
    name: "solari-dispatch",
    role: "Systems & Realtime UI",
    year: "2026",
    status: "ACTIVE",
    summaryEn:
      "Sub-20ms WebSocket transit departure telemetry driving mechanical split-flap boards and SBB station clocks.",
    summaryVi:
      "Hệ thống điều phối bảng lật thời gian thực độ trễ dưới 20ms cùng đồng hồ đường sắt SBB 58.5s.",
    stack: ["Rust", "WebSockets", "Web Audio", "Canvas", "Edge"],
    metrics: "P99 11MS · 99.98% UPTIME",
    repo: "github.com/trungtien-org/solari-dispatch",
  },
  {
    id: "gridkit",
    code: "PRJ-03",
    name: "din-raster-cli",
    role: "CLI & Compiler Author",
    year: "2025",
    status: "SHIPPED",
    summaryEn:
      "Deterministic DIN ISO 216 poster and typographic spec compiler emitting SVG, PDF, and CSS custom property manifests.",
    summaryVi:
      "Trình biên dịch lưới DIN ISO 216 xuất trực tiếp SVG, PDF và tập CSS custom properties chuẩn xác.",
    stack: ["Node 22", "SVG", "CSS Tokens", "Vitest"],
    metrics: "0 DEPS · 1.4MS COMPILE",
    repo: "github.com/trungtien-org/din-raster-cli",
  },
];

const STACK_ROWS = [
  { group: "UI / DESIGN", items: "React 19 · TypeScript 5 · Tailwind CSS v4 · Base UI · SVG" },
  { group: "SYSTEMS / CLI", items: "Node 22 · Rust · Go · Stdio MCP · WebSocket Telemetry" },
  { group: "TYPOGRAPHY", items: "Swiss 12-Col Grid · DIN √2 · EN/VI Diacritic Calibration" },
  { group: "QA / TOOLING", items: "Vitest · Playwright Visual QA · GitHub Actions · a11y" },
];

const TIMELINE_ROWS = [
  {
    period: "2025 — NOW",
    title: "Principal UI & Systems Engineer · Zurich / Saigon",
    detailEn: "Architecting multi-theme design systems, terminal interfaces, and AI-native MCP tooling.",
    detailVi: "Kiến trúc sư hệ thống thiết kế đa trường phái, giao diện terminal và công cụ MCP cho AI.",
  },
  {
    period: "2023 — 2025",
    title: "Staff Frontend Engineer · Realtime Telemetry Ops",
    detailEn: "Built keyboard-first monitoring consoles processing 50k+ live events/sec with zero frame drops.",
    detailVi: "Xây dựng bàn điều khiển giám sát tối ưu bàn phím xử lý hơn 50.000 sự kiện/giây mượt mà.",
  },
  {
    period: "2020 — 2023",
    title: "Design Technologist · Editorial & Kinetic Systems",
    detailEn: "Engineered bilingual EN/VI typography frameworks and exhibition poster generators.",
    detailVi: "Phát triển khung typography song ngữ Anh-Việt và công cụ sinh áp-phích triển lãm.",
  },
];

export interface TemplateTuiPortfolioProps {
  locale?: "en" | "vi";
  handle?: string;
  className?: string;
}

export function TemplateTuiPortfolio({
  locale = "en",
  handle = "minh@forma-tty",
  className,
}: TemplateTuiPortfolioProps) {
  const { playSound } = useForma();
  const [tab, setTab] = React.useState<PortfolioTab>("projects");
  const [selectedId, setSelectedId] = React.useState<string>(PROJECTS[0].id);
  const [command, setCommand] = React.useState("");
  const [history, setHistory] = React.useState<string[]>([
    locale === "vi"
      ? "$ whoami -> Kỹ sư Hệ thống Giao diện · Thụy Sĩ / Việt Nam · Sẵn sàng hợp tác"
      : "$ whoami -> Systems & Design Engineer · Zurich / Saigon · Open for OSS & advisory",
    locale === "vi"
      ? "$ tip -> Gõ lệnh: projects | stack | timeline | contact | clear"
      : "$ tip -> Run commands: projects | stack | timeline | contact | clear",
  ]);

  const activeProject =
    PROJECTS.find((p) => p.id === selectedId) ?? PROJECTS[0];

  const runCmd = (raw: string) => {
    const clean = raw.trim().toLowerCase();
    if (!clean) return;
    playSound("keyClick");

    if (clean === "clear") {
      setHistory([]);
      return;
    }

    let response = "";
    if (clean === "help") {
      response = "commands: whoami | projects | stack | timeline | contact | open <01..03> | clear";
    } else if (clean === "whoami" || clean === "about") {
      response =
        locale === "vi"
          ? "Minh Tran — Thiết kế giao diện toán học, TUI tốc độ cao & hệ thống React 19."
          : "Minh Tran — Mathematical UI architecture, keyboard-first TUI & React 19 systems.";
    } else if (clean === "projects" || clean === "ls") {
      setTab("projects");
      response = PROJECTS.map((p) => `${p.code}:${p.name}`).join("  ");
    } else if (clean === "stack") {
      setTab("stack");
      response = "Loaded technical matrix (4 domains · 18 tools).";
    } else if (clean === "timeline" || clean === "experience") {
      setTab("timeline");
      response = "Loaded career log (2020 — 2026).";
    } else if (clean === "contact") {
      setTab("contact");
      response = "Channels ready: github.com/trungtien-org · hello@forma-ui.dev";
    } else if (clean.startsWith("open ")) {
      const arg = clean.slice(5).trim();
      const hit = PROJECTS.find(
        (p) =>
          p.id === arg ||
          p.code.toLowerCase().endsWith(arg) ||
          p.name.includes(arg),
      );
      if (hit) {
        setTab("projects");
        setSelectedId(hit.id);
        response = `Inspecting ${hit.code} (${hit.name}) — ${hit.metrics}`;
      } else {
        response = `err: project '${arg}' not found (try: open 01)`;
      }
    } else {
      response = `sh: unknown command '${clean}' (try 'help')`;
    }

    setHistory((prev) => [...prev.slice(-5), `$ ${clean}`, `  ${response}`]);
  };

  const tabs: Array<{ id: PortfolioTab; keyHint: string; labelEn: string; labelVi: string }> = [
    { id: "projects", keyHint: "1", labelEn: "PROJECTS", labelVi: "DỰ ÁN" },
    { id: "stack", keyHint: "2", labelEn: "STACK", labelVi: "CÔNG NGHỆ" },
    { id: "timeline", keyHint: "3", labelEn: "TIMELINE", labelVi: "KINH NGHIỆM" },
    { id: "contact", keyHint: "4", labelEn: "CONTACT", labelVi: "LIÊN HỆ" },
  ];

  return (
    <div
      className={cn(
        "forma-frame bg-[var(--forma-bg)] p-4 flex flex-col gap-4",
        className,
      )}
    >
      {/* Top ASCII / Box-Drawing Identity Header */}
      <div className="forma-panel p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4 border border-[var(--forma-border)]">
        <div className="flex flex-col gap-1.5">
          <div className="forma-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--forma-accent)]">
            ┌─[ TTY0 // PORTFOLIO.SH ]───────────────────[ONLINE]─┐
          </div>
          <h2 className="forma-display text-2xl sm:text-3xl font-bold text-[var(--forma-fg)]">
            {locale === "vi" ? "MINH TRẦN · KỸ SƯ HỆ THỐNG UI" : "MINH TRAN · SYSTEMS & UI ENGINEER"}
          </h2>
          <p className="forma-mono text-xs text-[var(--forma-muted)] max-w-2xl">
            {locale === "vi"
              ? "Xây dựng design system đa trường phái, giao diện terminal ưu tiên bàn phím và công cụ phát triển mã nguồn mở."
              : "Building multi-movement design systems, keyboard-first terminal consoles, and open-source developer tools."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <Badge variant="success" dot>
            {locale === "vi" ? "SẴN SÀNG NHẬN DỰ ÁN" : "AVAILABLE · Q1 2027"}
          </Badge>
          <Badge variant="outline">UTC+7 / CET</Badge>
        </div>
      </div>

      {/* Navigation Command Tabs */}
      <div
        role="tablist"
        aria-label={locale === "vi" ? "Mục hồ sơ terminal" : "Terminal portfolio sections"}
        className="flex flex-wrap items-center gap-2"
      >
        {tabs.map((item) => (
          <Button
            key={item.id}
            role="tab"
            aria-selected={tab === item.id}
            size="sm"
            variant={tab === item.id ? "primary" : "outline"}
            shortcut={item.keyHint}
            onClick={() => {
              setTab(item.id);
              runCmd(item.id);
            }}
          >
            {locale === "vi" ? item.labelVi : item.labelEn}
          </Button>
        ))}
      </div>

      {/* Main Split-Pane Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-7 flex flex-col gap-4">
          {tab === "projects" ? (
            <TuiPane
              title={locale === "vi" ? "DANH SÁCH DỰ ÁN TIÊU BIỂU" : "SHIPPED SYSTEMS & OSS"}
              index="01"
              shortcut="[J/K]"
              active
              meta={`${PROJECTS.length} REPOS`}
            >
              <div className="flex flex-col divide-y divide-[var(--forma-border-subtle)]">
                {PROJECTS.map((proj) => {
                  const selected = proj.id === activeProject.id;
                  return (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => {
                        playSound("keyClick");
                        setSelectedId(proj.id);
                      }}
                      className={cn(
                        "w-full text-left px-3 py-3 cursor-pointer flex flex-col gap-1.5 transition-[background-color,color]",
                        selected
                          ? "bg-[var(--forma-fg)] text-[var(--forma-bg)]"
                          : "hover:bg-[var(--forma-surface-alt)] text-[var(--forma-fg)]",
                      )}
                    >
                      <div className="forma-mono flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-bold">
                          {selected ? "▶ " : "  "}
                          {proj.code} · {proj.name}
                        </span>
                        <span className="text-[11px] opacity-85">
                          [{proj.status}] · {proj.year}
                        </span>
                      </div>
                      <p className="text-xs opacity-85 leading-relaxed">
                        {locale === "vi" ? proj.summaryVi : proj.summaryEn}
                      </p>
                    </button>
                  );
                })}
              </div>
            </TuiPane>
          ) : tab === "stack" ? (
            <TuiPane
              title={locale === "vi" ? "MA TRẬN CÔNG NGHỆ" : "TECHNICAL STACK MATRIX"}
              index="02"
              active
              meta="VERIFIED"
            >
              <div className="flex flex-col gap-3 forma-mono text-xs">
                {STACK_ROWS.map((row) => (
                  <div
                    key={row.group}
                    className="border border-[var(--forma-border-subtle)] bg-[var(--forma-surface-alt)] p-3 flex flex-col gap-1"
                  >
                    <div className="text-[11px] font-bold text-[var(--forma-accent)]">
                      {row.group}
                    </div>
                    <div className="text-[var(--forma-fg)]">{row.items}</div>
                  </div>
                ))}
              </div>
            </TuiPane>
          ) : tab === "timeline" ? (
            <TuiPane
              title={locale === "vi" ? "NHẬT KÝ KINH NGHIỆM" : "CAREER EXECUTION LOG"}
              index="03"
              active
              meta="2020-2026"
            >
              <div className="flex flex-col gap-3">
                {TIMELINE_ROWS.map((entry) => (
                  <div
                    key={entry.period}
                    className="border-l-2 border-[var(--forma-accent)] pl-3 flex flex-col gap-1"
                  >
                    <div className="forma-mono text-[11px] font-bold text-[var(--forma-accent)]">
                      {entry.period}
                    </div>
                    <div className="forma-display text-sm font-bold text-[var(--forma-fg)]">
                      {entry.title}
                    </div>
                    <p className="text-xs text-[var(--forma-muted)]">
                      {locale === "vi" ? entry.detailVi : entry.detailEn}
                    </p>
                  </div>
                ))}
              </div>
            </TuiPane>
          ) : (
            <TuiPane
              title={locale === "vi" ? "KÊNH KẾT NỐI TRỰC TIẾP" : "DIRECT DISPATCH CHANNELS"}
              index="04"
              active
              meta="PGP OK"
            >
              <div className="forma-mono flex flex-col gap-2 text-xs text-[var(--forma-fg)]">
                <div className="border border-[var(--forma-border-subtle)] p-3 flex items-center justify-between gap-2">
                  <span className="text-[var(--forma-muted)]">GITHUB</span>
                  <span className="font-bold">github.com/trungtien-org</span>
                </div>
                <div className="border border-[var(--forma-border-subtle)] p-3 flex items-center justify-between gap-2">
                  <span className="text-[var(--forma-muted)]">EMAIL</span>
                  <span className="font-bold">hello@forma-ui.dev</span>
                </div>
                <div className="border border-[var(--forma-border-subtle)] p-3 flex items-center justify-between gap-2">
                  <span className="text-[var(--forma-muted)]">LOCATION</span>
                  <span className="font-bold">Zurich / Ho Chi Minh City</span>
                </div>
              </div>
            </TuiPane>
          )}
        </div>

        {/* Right Column: Active Inspector + Interactive Shell */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <TuiPane
            title={`${locale === "vi" ? "CHI TIẾT" : "INSPECTOR"} · ${activeProject.code}`}
            index="INSP"
            meta={activeProject.status}
          >
            <div className="flex flex-col gap-3">
              <div className="flex items-baseline justify-between gap-2">
                <span className="forma-display text-lg font-bold text-[var(--forma-fg)]">
                  {activeProject.name}
                </span>
                <span className="forma-mono text-[11px] font-bold text-[var(--forma-accent)]">
                  {activeProject.metrics}
                </span>
              </div>
              <p className="text-xs text-[var(--forma-muted)] leading-relaxed">
                {locale === "vi" ? activeProject.summaryVi : activeProject.summaryEn}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {activeProject.stack.map((tech) => (
                  <Badge key={tech} variant="outline">
                    {tech}
                  </Badge>
                ))}
              </div>
              <div className="forma-mono text-[11px] text-[var(--forma-muted)] border-t border-[var(--forma-border-subtle)] pt-2">
                REPO: <span className="text-[var(--forma-fg)] font-semibold">{activeProject.repo}</span>
              </div>
            </div>
          </TuiPane>

          {/* Interactive Portfolio Shell */}
          <TuiPane
            title={locale === "vi" ? "DÒNG LỆNH TƯƠNG TÁC" : "INTERACTIVE SHELL"}
            index="SH"
            shortcut="[↵]"
            meta="BASH"
          >
            <div className="flex flex-col gap-2">
              <div className="forma-mono bg-[var(--forma-term-bg)] text-[var(--forma-term-fg)] border border-[var(--forma-term-border)] p-3 text-xs flex flex-col gap-1 min-h-[108px] max-h-[140px] overflow-y-auto">
                {history.length === 0 ? (
                  <span className="text-[var(--forma-term-muted)]">
                    {locale === "vi" ? "Đã xóa màn hình. Gõ 'help'." : "Buffer cleared. Type 'help'."}
                  </span>
                ) : (
                  history.map((line, idx) => (
                    <div
                      key={`${idx}-${line}`}
                      className={
                        line.startsWith("$")
                          ? "text-[var(--forma-term-accent)] font-semibold"
                          : "text-[var(--forma-term-ok)]"
                      }
                    >
                      {line}
                    </div>
                  ))
                )}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  runCmd(command);
                  setCommand("");
                }}
                className="forma-inset forma-mono flex items-center gap-2 px-3 py-1.5 text-xs"
              >
                <span className="text-[var(--forma-accent)] font-bold shrink-0">
                  {handle}:~$
                </span>
                <input
                  type="text"
                  aria-label={locale === "vi" ? "Nhập lệnh terminal portfolio" : "Portfolio terminal command"}
                  value={command}
                  onChange={(e) => setCommand(e.target.value)}
                  placeholder={locale === "vi" ? "whoami, open 02, stack…" : "whoami, open 02, stack…"}
                  className="min-w-0 flex-1 bg-transparent text-base sm:text-xs text-[var(--forma-fg)] placeholder:text-[var(--forma-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--forma-focus-ring)]"
                />
                <button
                  type="submit"
                  className="forma-mono cursor-pointer text-[11px] font-bold uppercase text-[var(--forma-accent)] hover:underline"
                >
                  RUN
                </button>
              </form>
            </div>
          </TuiPane>
        </div>
      </div>

      <TuiStatusBar
        modeLabel="PORTFOLIO"
        context={`${handle} :: ${tab.toUpperCase()} :: ${activeProject.name}`}
        hints={[
          { keys: "1-4", label: locale === "vi" ? "Chuyển mục" : "Sections" },
          { keys: "OPEN 01", label: locale === "vi" ? "Xem dự án" : "Inspect" },
          { keys: "HELP", label: locale === "vi" ? "Trợ giúp" : "Commands" },
        ]}
        rightTelemetry="TUI PORTFOLIO · 0 BLOAT"
      />
    </div>
  );
}
