import * as React from "react";
import {
  AiAgentCard,
  AppShell,
  AudioDeck,
  AuthCard,
  Badge,
  BauhausBadgeMatrix,
  Button,
  CommandPaletteTui,
  ControlCenter,
  DataFlow,
  DataTable,
  DataTickerBar,
  EditorialPosterCard,
  ExecutionTrace,
  ExportPanel,
  FloatingDock,
  FocusTimer,
  FolderDeck,
  FormaProvider,
  FullChat,
  IndexTable,
  InteractiveTerminal,
  KanbanBoard,
  Kinetic404,
  KineticHeadline,
  Leaderboard,
  LayoutRuler,
  MarketingShowcase,
  MetricSpecimen,
  NotificationCenter,
  PalettePicker,
  PricingTable,
  ProjectChecklist,
  PromptLibrary,
  Questionnaire,
  SplitFlapBoard,
  SplitFlapStudio,
  StatBar,
  SwissChart,
  SwissGridSystem,
  SwissPosterComposer,
  SwissRailwayClock,
  TemplateAgencyPortfolio,
  TemplateFinancialTui,
  TemplateOpsSplitFlap,
  TemplateTuiPortfolio,
  ThemeSpecimenBar,
  Timeline,
  TuiPane,
  TuiStatusBar,
  TypeScale,
  UptimeHeatmap,
  WeatherGridCard,
  WindowFrame,
  type FormaTheme,
} from "@trungtien-org/forma-ui";
import type { ShowcaseItem } from "./types";

function CommandPaletteDemo() {
  const [open, setOpen] = React.useState(false);
  const [stageTheme, setStageTheme] = React.useState<FormaTheme>("swiss");
  const [stageGrid, setStageGrid] = React.useState(false);
  const [exportStatus, setExportStatus] = React.useState<string | null>(null);

  const exportStageSvg = () => {
    try {
      const svg = `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 297" width="420" height="297">\n  <rect width="420" height="297" fill="${stageTheme === "bauhaus" ? "#fbf5e6" : "#ffffff"}"/>\n  <rect x="14" y="14" width="392" height="269" fill="none" stroke="#111111" stroke-width="2"/>\n  <text x="28" y="64" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="${stageTheme === "bauhaus" ? "#1d4ed8" : "#e1251b"}">SCOPED STAGE · ${stageTheme.toUpperCase()}</text>\n  <text x="28" y="126" font-family="Space Grotesk, sans-serif" font-size="28" font-weight="700" fill="#111111">Command Palette Export</text>\n  <text x="28" y="176" font-family="IBM Plex Mono, monospace" font-size="12" fill="#555555">GRID: ${stageGrid ? "12-COL ON" : "OFF"} · DIN ISO 216 (420×297)</text>\n</svg>`;
      const filename = `forma-command-stage-${stageTheme}.svg`;
      const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setExportStatus(`Exported ${filename} (${svg.length} bytes)`);
    } catch {
      setExportStatus("Export failed in this browser.");
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-3">
        <Button size="sm" variant="primary" onClick={() => setOpen(true)}>
          Launch TUI Command Palette
        </Button>
        <span className="forma-mono text-xs text-[var(--forma-muted)]">
          Controls scoped preview below (zero page side-effects)
        </span>
      </div>

      <FormaProvider
        target="self"
        theme={stageTheme}
        mode="light"
        gridOverlay={stageGrid}
      >
        <div
          data-testid="cmd-palette-stage"
          data-stage-theme={stageTheme}
          data-stage-grid={String(stageGrid)}
          className="forma-frame p-4 flex flex-wrap items-center justify-between gap-3 bg-[var(--forma-surface)]"
        >
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <Badge variant="accent">{stageTheme.toUpperCase()}</Badge>
              <Badge variant="outline">GRID: {stageGrid ? "ON" : "OFF"}</Badge>
            </div>
            <span className="forma-display text-base font-bold text-[var(--forma-fg)]">
              Scoped Stage Target ({stageTheme})
            </span>
          </div>
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              setStageTheme("swiss");
              setStageGrid(false);
              setExportStatus(null);
            }}
          >
            Reset Stage
          </Button>
        </div>
      </FormaProvider>

      {exportStatus ? (
        <span role="status" className="forma-mono text-xs font-semibold text-[var(--forma-success)]">
          ✓ {exportStatus}
        </span>
      ) : null}

      <CommandPaletteTui
        open={open}
        onOpenChange={setOpen}
        commands={[
          {
            id: "grid",
            label: stageGrid ? "Hide 12-Column Swiss Grid" : "Inspect 12-Column Swiss Grid",
            group: "GRID",
            onSelect: () => setStageGrid((g) => !g),
          },
          {
            id: "bauhaus",
            label: "Switch to Bauhaus Dessau",
            group: "THEME",
            onSelect: () => setStageTheme("bauhaus"),
          },
          {
            id: "swiss",
            label: "Switch to Swiss Grid",
            group: "THEME",
            onSelect: () => setStageTheme("swiss"),
          },
          {
            id: "export",
            label: "Export DIN √2 Poster SVG",
            group: "EXPORT",
            onSelect: exportStageSvg,
          },
        ]}
      />
    </div>
  );
}

export const SHOWCASE_BLOCK_ITEMS: ShowcaseItem[] = [
  // 15 Signature Graphic, Kinetic & TUI Blocks
  {
    slug: "split-flap-board",
    kind: "block",
    category: "signature",
    title: "SplitFlapBoard",
    descriptionEn: "Authentic Solari di Udine / Vestaboard hinged split-flap display with cascade/wave transitions & Web Audio clacks.",
    descriptionVi: "Bảng lật cơ khí chuẩn Solari/Vestaboard kèm chuyển động sóng và âm thanh Web Audio.",
    jsx: `<SplitFlapBoard lines={["■ IC3  ZURICH  14:07", "● SE1  SAIGON  19:30"]} columns={20} rows={2} />`,
    render: () => (
      <SplitFlapBoard
        lines={["■ IC3 ZURICH 14:07", "● SE1 SAIGON 19:30"]}
        columns={18}
        rows={2}
        size="sm"
        header="SOLARI DEPARTURE DRUM"
      />
    ),
  },
  {
    slug: "swiss-railway-clock",
    kind: "block",
    category: "signature",
    title: "SwissRailwayClock",
    descriptionEn: "Hans Hilfiker 1944 SBB railway clock featuring authentic 58.5s sweep + 1.5s hold at 12:00 + synchronous minute jump.",
    descriptionVi: "Đồng hồ đường sắt Thụy Sĩ SBB 1944 quét 58.5s + dừng 1.5s đỉnh 12h rồi nhảy phút đồng bộ.",
    jsx: `<SwissRailwayClock size={180} station="ZÜRICH HB" speed={1} />`,
    render: () => (
      <div className="flex justify-center">
        <SwissRailwayClock size={172} station="ZÜRICH HB" speed={6} />
      </div>
    ),
  },
  {
    slug: "swiss-grid-system",
    kind: "block",
    category: "signature",
    title: "SwissGridSystem",
    descriptionEn: "Exposed 12-column Müller-Brockmann architectural grid frame with numbered column rails.",
    descriptionVi: "Khung lưới kiến trúc 12 cột lộ thiên đánh số kiểu Müller-Brockmann.",
    jsx: `<SwissGridSystem columns={12} code="DIN √2 RASTER">...</SwissGridSystem>`,
    render: () => (
      <SwissGridSystem columns={12} code="12-COL RASTER">
        <div className="forma-mono text-xs text-[var(--forma-fg)]">
          Exposed architectural grid container calibrated to 4px baseline units.
        </div>
      </SwissGridSystem>
    ),
  },
  {
    slug: "kinetic-headline",
    kind: "block",
    category: "signature",
    title: "KineticHeadline",
    descriptionEn: "Word-level kinetic display typography preserving Vietnamese stacked diacritics across 4 effects.",
    descriptionVi: "Tiêu đề chữ động tách cấp từ bảo toàn dấu chồng tiếng Việt với 4 hiệu ứng.",
    jsx: `<KineticHeadline effect="shear" accentWordIndex={1} text="Mathematical Precision" />`,
    render: (locale) => (
      <KineticHeadline
        as="h3"
        effect="shear"
        accentWordIndex={1}
        eyebrow={locale === "vi" ? "DI CHUỘT LÊN TỪ" : "HOVER EACH WORD"}
        text={locale === "vi" ? "Thiết kế Hệ thống Lưới" : "Mathematical Kinetic Type"}
        className="text-2xl sm:text-3xl"
      />
    ),
  },
  {
    slug: "command-palette-tui",
    kind: "block",
    category: "signature",
    title: "CommandPaletteTui",
    descriptionEn: "Keyboard-first TUI command launcher with fuzzy search, grouped shortcuts, and Esc dismissal.",
    descriptionVi: "Bảng lệnh nhanh TUI hỗ trợ tìm kiếm mờ và điều khiển hoàn toàn bằng bàn phím.",
    jsx: `<CommandPaletteTui open={open} onOpenChange={setOpen} commands={commands} />`,
    render: () => <CommandPaletteDemo />,
  },
  {
    slug: "index-table",
    kind: "block",
    category: "signature",
    title: "IndexTable",
    descriptionEn: "High-density monospace index table with live row filter and tabular alignment.",
    descriptionVi: "Bảng chỉ mục mật độ cao chuẩn TUI kèm lọc dòng tức thì.",
    jsx: `<IndexTable title="NODES" rows={rows} rowKey={(r) => r.id} columns={columns} />`,
    render: () => (
      <IndexTable
        title="EDGE NODES"
        rowKey={(r) => String(r.id)}
        rows={[
          { id: "ZRH-01", region: "EU-CENTRAL", ms: "8ms" },
          { id: "SGN-02", region: "AP-SOUTH", ms: "11ms" },
          { id: "TYO-03", region: "AP-EAST", ms: "14ms" },
        ]}
        columns={[
          { key: "id", header: "NODE" },
          { key: "region", header: "REGION" },
          { key: "ms", header: "LATENCY", align: "right" },
        ]}
      />
    ),
  },
  {
    slug: "data-ticker-bar",
    kind: "block",
    category: "signature",
    title: "DataTickerBar",
    descriptionEn: "Continuous kinetic telemetry marquee ribbon with hover-to-pause and semantic deltas.",
    descriptionVi: "Dải băng dữ liệu chạy liên tục kiểu sàn giao dịch, di chuột để tạm dừng.",
    jsx: `<DataTickerBar inverted items={[{ label: "SWISS", value: "12-COL", delta: "OK", tone: "up" }]} />`,
    render: () => (
      <DataTickerBar
        inverted
        items={[
          { label: "SWISS", value: "12-COL", delta: "0PX", tone: "neutral" },
          { label: "BAUHAUS", value: "1925", delta: "TRIAD", tone: "up" },
          { label: "REGISTRY", value: "119 ITEMS", delta: "100%", tone: "up" },
        ]}
      />
    ),
  },
  {
    slug: "bauhaus-badge-matrix",
    kind: "block",
    category: "signature",
    title: "BauhausBadgeMatrix",
    descriptionEn: "Kandinsky color-form triad (Yellow Triangle, Red Square, Blue Circle) telemetry grid.",
    descriptionVi: "Ma trận thông số ứng dụng bộ ba hình-màu Kandinsky (Tam giác, Vuông, Tròn).",
    jsx: `<BauhausBadgeMatrix cells={[{ id: "1", shape: "triangle", label: "SBB", value: "58.5s" }]} />`,
    render: () => (
      <BauhausBadgeMatrix
        cells={[
          { id: "1", shape: "triangle", label: "MOVEMENTS", value: "05×2", caption: "Light & Dark" },
          { id: "2", shape: "square", label: "REGISTRY", value: "119", caption: "100% Live" },
          { id: "3", shape: "circle", label: "ICONS", value: "48", caption: "24×24 SVG" },
        ]}
      />
    ),
  },
  {
    slug: "tui-pane",
    kind: "block",
    category: "signature",
    title: "TuiPane",
    descriptionEn: "Terminal panel with embedded box-drawing top title (┌─[ PANEL ]─┐) and shortcut badge.",
    descriptionVi: "Khung terminal có tiêu đề nhúng viền (┌─[ PANEL ]─┐) và nhãn phím tắt.",
    jsx: `<TuiPane title="TELEMETRY" index="01" shortcut="[F1]" active>...</TuiPane>`,
    render: () => (
      <TuiPane title="TELEMETRY" index="01" shortcut="[F1]" meta="60FPS" active>
        <div className="forma-mono text-xs text-[var(--forma-muted)]">
          Embedded box-drawing chrome inspired by Bloomberg &amp; Ratatui.
        </div>
      </TuiPane>
    ),
  },
  {
    slug: "tui-status-bar",
    kind: "block",
    category: "signature",
    title: "TuiStatusBar",
    descriptionEn: "Bottom terminal mode bar displaying active context, keybinding hints, and telemetry.",
    descriptionVi: "Thanh trạng thái TUI hiển thị chế độ hiện hành, phím tắt và thông số hệ thống.",
    jsx: `<TuiStatusBar modeLabel="SWISS" context="forma-ui :: main" hints={[{ keys: "⌘K", label: "Palette" }]} />`,
    render: () => (
      <TuiStatusBar
        modeLabel="SWISS"
        context="forma-ui :: v2.0"
        hints={[
          { keys: "⌘K", label: "CMD" },
          { keys: "G", label: "GRID" },
        ]}
        rightTelemetry="119 LIVE"
      />
    ),
  },
  {
    slug: "editorial-poster-card",
    kind: "block",
    category: "signature",
    title: "EditorialPosterCard",
    descriptionEn: "Kunsthalle asymmetric exhibition poster card with giant catalog number and typographic hierarchy.",
    descriptionVi: "Thẻ áp-phích triển lãm Kunsthalle với số chỉ mục ngoại cỡ và bố cục bất đối xứng.",
    jsx: `<EditorialPosterCard issue="01" category="ZÜRICH" title="Constructive Graphic Design" subtitle="Swiss & Vietnamese typographic discipline." date="2026" location="ZÜRICH" />`,
    render: () => (
      <EditorialPosterCard
        issue="01"
        category="KUNSTHALLE ZÜRICH"
        title="Constructive Graphic Systems"
        subtitle="Bilingual Swiss & Vietnamese typographic discipline."
        date="DIN A2 · 2026"
        location="ZÜRICH / SAIGON"
      />
    ),
  },
  {
    slug: "metric-specimen",
    kind: "block",
    category: "signature",
    title: "MetricSpecimen",
    descriptionEn: "Bold tabular KPI specimen card with Swiss hairline divider and trend indicator.",
    descriptionVi: "Thẻ chỉ số KPI tabular-nums sắc nét kèm chỉ báo xu hướng.",
    jsx: `<MetricSpecimen index="KPI-01" label="COVERAGE" value="119/119" delta="LIVE" tone="up" />`,
    render: () => (
      <MetricSpecimen
        index="KPI-01"
        label="LIVE SHOWCASE COVERAGE"
        value="119/119"
        delta="SYNCED"
        tone="up"
      />
    ),
  },
  {
    slug: "theme-specimen-bar",
    kind: "block",
    category: "signature",
    title: "ThemeSpecimenBar",
    descriptionEn: "Live global movement switcher bar controlling all 5 movements, Light/Dark, Grid overlay, and Sound.",
    descriptionVi: "Thanh chuyển đổi trực tiếp 5 trường phái, Sáng/Tối, Lưới 12 cột và Âm thanh.",
    jsx: `<ThemeSpecimenBar locale="en" />`,
    span: "full",
    render: (locale) => <ThemeSpecimenBar locale={locale} />,
  },
  {
    slug: "split-flap-studio",
    kind: "block",
    category: "signature",
    title: "SplitFlapStudio",
    descriptionEn: "Interactive Solari departure & status studio with live message editor, presets, and transition controls.",
    descriptionVi: "Phòng studio tương tác bảng lật sân bay với bộ soạn thảo trực tiếp và preset.",
    jsx: `<SplitFlapStudio locale="en" />`,
    span: "full",
    render: (locale) => <SplitFlapStudio locale={locale} />,
  },
  {
    slug: "swiss-poster-composer",
    kind: "block",
    category: "signature",
    title: "SwissPosterComposer",
    descriptionEn: "Interactive DIN √2 Swiss poster & grid composer with live SVG vector download.",
    descriptionVi: "Trình sáng tác áp-phích Thụy Sĩ tỷ lệ DIN √2 xuất tệp vector SVG.",
    jsx: `<SwissPosterComposer locale="en" />`,
    span: "full",
    render: (locale) => <SwissPosterComposer locale={locale} />,
  },
  {
    slug: "type-scale",
    kind: "block",
    category: "signature",
    title: "TypeScale",
    descriptionEn: "Interactive harmonic typographic scale specimen (DIN √2, 4:3, 5:4) with live Vietnamese diacritic clearance.",
    descriptionVi: "Thang cỡ chữ hài hòa tương tác (DIN √2, 4:3, 5:4) kiểm tra trực tiếp dấu tiếng Việt.",
    jsx: `<TypeScale locale="en" defaultRatio="din" />`,
    span: "full",
    render: (locale) => <TypeScale locale={locale} />,
  },
  {
    slug: "layout-ruler",
    kind: "block",
    category: "signature",
    title: "LayoutRuler",
    descriptionEn: "Interactive Swiss architectural grid and caliper ruler for asymmetric column spans and gutter rhythm.",
    descriptionVi: "Thước đo lưới kiến trúc Thụy Sĩ tương tác cho bố cục cột bất đối xứng và nhịp rãnh.",
    jsx: `<LayoutRuler locale="en" defaultColumns={12} defaultSplit={8} />`,
    span: "full",
    render: (locale) => <LayoutRuler locale={locale} />,
  },

  // 8 Data & Operations Blocks
  {
    slug: "data-table",
    kind: "block",
    category: "data-ops",
    title: "DataTable",
    descriptionEn: "Full-featured Swiss/TUI data grid with search, column sorting, multi-select, pagination & J/K keyboard nav.",
    descriptionVi: "Bảng dữ liệu nâng cấp có tìm kiếm, sắp xếp, chọn nhiều dòng, phân trang và phím tắt J/K.",
    jsx: `<DataTable title="CLUSTER NODES" columns={cols} rows={rows} rowKey={(r) => r.id} />`,
    span: "full",
    render: () => (
      <DataTable
        title="PRODUCTION FLEET"
        pageSize={4}
        rowKey={(r) => String(r.id)}
        columns={[
          { key: "id", header: "NODE" },
          { key: "region", header: "REGION" },
          { key: "status", header: "STATE" },
          { key: "rps", header: "REQ/S", align: "right" },
          { key: "p99", header: "P99 MS", align: "right" },
        ]}
        rows={[
          { id: "ZRH-01", region: "EU-CENTRAL", status: "HEALTHY", rps: 14200, p99: 8 },
          { id: "SGN-02", region: "AP-SOUTH", status: "HEALTHY", rps: 11850, p99: 11 },
          { id: "BSL-03", region: "EU-WEST", status: "SYNCING", rps: 9410, p99: 14 },
          { id: "TYO-04", region: "AP-EAST", status: "HEALTHY", rps: 13100, p99: 9 },
          { id: "NYC-05", region: "US-EAST", status: "HEALTHY", rps: 16400, p99: 12 },
        ]}
      />
    ),
  },
  {
    slug: "data-flow",
    kind: "block",
    category: "data-ops",
    title: "DataFlow",
    descriptionEn: "90° Manhattan orthogonal Swiss architecture topology diagram with clickable edge tracing.",
    descriptionVi: "Sơ đồ luồng kiến trúc thẳng góc Manhattan 90° chuẩn Thụy Sĩ có chọn nút tương tác.",
    jsx: `<DataFlow />`,
    span: "full",
    render: () => <DataFlow />,
  },
  {
    slug: "kanban-board",
    kind: "block",
    category: "data-ops",
    title: "KanbanBoard",
    descriptionEn: "Numbered 01/02/03 Swiss column workflow board with real card transfers and quick creation.",
    descriptionVi: "Bảng Kanban cột đánh số 01/02/03 thao tác chuyển thẻ thật và thêm thẻ nhanh.",
    jsx: `<KanbanBoard />`,
    span: "full",
    render: () => <KanbanBoard />,
  },
  {
    slug: "timeline",
    kind: "block",
    category: "data-ops",
    title: "Timeline",
    descriptionEn: "Vertical Swiss grid-axis chronology with ISO timestamps and semantic status squares.",
    descriptionVi: "Dòng thời gian trục lưới Thụy Sĩ kèm dấu giờ ISO và ô trạng thái.",
    jsx: `<Timeline />`,
    render: () => <Timeline />,
  },
  {
    slug: "uptime-heatmap",
    kind: "block",
    category: "data-ops",
    title: "UptimeHeatmap",
    descriptionEn: "90-day crisp geometric operational availability matrix with hover day inspector & SLA readout.",
    descriptionVi: "Lưới 90 ngày dạng ma trận hình học sắc nét có xem chi tiết từng ngày và chỉ số SLA.",
    jsx: `<UptimeHeatmap />`,
    render: () => <UptimeHeatmap />,
  },
  {
    slug: "swiss-chart",
    kind: "block",
    category: "data-ops",
    title: "SwissChart",
    descriptionEn: "Pure SVG Swiss information-design chart supporting live bar, line, and area mode switching.",
    descriptionVi: "Biểu đồ cột/đường/vùng SVG chuẩn thông tin học Thụy Sĩ có đọc điểm trực tiếp.",
    jsx: `<SwissChart defaultType="bar" />`,
    render: () => <SwissChart />,
  },
  {
    slug: "stat-bar",
    kind: "block",
    category: "data-ops",
    title: "StatBar",
    descriptionEn: "Multi-segment Swiss proportion bar with tabular breakdown legend.",
    descriptionVi: "Thanh tỷ trọng đa phân đoạn kèm chú thích số liệu tabular-nums.",
    jsx: `<StatBar />`,
    render: () => <StatBar />,
  },
  {
    slug: "leaderboard",
    kind: "block",
    category: "data-ops",
    title: "Leaderboard",
    descriptionEn: "Ranked Swiss index standings table with delta indicators and magnitude tracks.",
    descriptionVi: "Bảng xếp hạng chỉ mục kèm chênh lệch và thanh độ lớn tỷ lệ.",
    jsx: `<Leaderboard />`,
    render: () => <Leaderboard />,
  },

  // 6 AI & Developer Blocks
  {
    slug: "ai-agent-card",
    kind: "block",
    category: "ai-dev",
    title: "AiAgentCard",
    descriptionEn: "Technical TUI AI agent card showing thinking trace, tool calls, streaming phases, and replay.",
    descriptionVi: "Thẻ tác tử AI dạng khối kỹ thuật hiển thị thinking trace, tool-call và replay.",
    jsx: `<AiAgentCard />`,
    render: () => <AiAgentCard />,
  },
  {
    slug: "execution-trace",
    kind: "block",
    category: "ai-dev",
    title: "ExecutionTrace",
    descriptionEn: "Bloomberg/TUI step-by-step agent execution waterfall with millisecond spans and token counts.",
    descriptionVi: "Bảng vết thực thi agent theo từng bước/ms/token chuẩn Bloomberg/TUI.",
    jsx: `<ExecutionTrace />`,
    render: () => <ExecutionTrace />,
  },
  {
    slug: "full-chat",
    kind: "block",
    category: "ai-dev",
    title: "FullChat",
    descriptionEn: "Multi-room Swiss/TUI messaging workspace with live channel switching and /status commands.",
    descriptionVi: "Khung trò chuyện đa phòng chuẩn TUI/Swiss hỗ trợ chuyển phòng và lệnh /status.",
    jsx: `<FullChat />`,
    span: "full",
    render: () => <FullChat />,
  },
  {
    slug: "prompt-library",
    kind: "block",
    category: "ai-dev",
    title: "PromptLibrary",
    descriptionEn: "Indexed catalog of reusable AI prompts with category codes, search, and 1-click copy.",
    descriptionVi: "Kho mẫu prompt tìm kiếm & lọc theo mã danh mục kèm sao chép 1 chạm.",
    jsx: `<PromptLibrary />`,
    render: () => <PromptLibrary />,
  },
  {
    slug: "interactive-terminal",
    kind: "block",
    category: "ai-dev",
    title: "InteractiveTerminal",
    descriptionEn: "Executable TUI command shell supporting live theme switching (theme bauhaus), grid, mode & status.",
    descriptionVi: "Terminal tương tác gõ lệnh chạy thật (help, status, theme brutal, grid, mode).",
    jsx: `<InteractiveTerminal />`,
    render: () => <InteractiveTerminal />,
  },
  {
    slug: "notification-center",
    kind: "block",
    category: "ai-dev",
    title: "NotificationCenter",
    descriptionEn: "Filterable system notification hub with unread badge, severity rails, and mark-all-read.",
    descriptionVi: "Bảng thông báo hệ thống lọc chưa đọc, phân loại mức độ và đánh dấu đã đọc.",
    jsx: `<NotificationCenter />`,
    render: () => <NotificationCenter />,
  },

  // 8 Workspace & Productivity Blocks
  {
    slug: "app-shell",
    kind: "block",
    category: "workspace",
    title: "AppShell",
    descriptionEn: "12-column Swiss application shell with collapsible sidebar rail, topbar, and status footer.",
    descriptionVi: "Khung ứng dụng lưới 12 cột gồm Sidebar đóng/mở, Topbar và Status bar.",
    jsx: `<AppShell brand="FORMA CONSOLE" />`,
    span: "full",
    render: () => <AppShell />,
  },
  {
    slug: "control-center",
    kind: "block",
    category: "workspace",
    title: "ControlCenter",
    descriptionEn: "Quick control deck for active graphic movement, Light/Dark polarity, 12-col grid, density & SFX.",
    descriptionVi: "Bảng chỉnh nhanh trường phái, chế độ sáng/tối, lưới, mật độ và âm thanh.",
    jsx: `<ControlCenter />`,
    render: () => <ControlCenter />,
  },
  {
    slug: "focus-timer",
    kind: "block",
    category: "workspace",
    title: "FocusTimer",
    descriptionEn: "Working Swiss Pomodoro chronometer combining geometric SVG progress ring and tabular MM:SS clock.",
    descriptionVi: "Đồng hồ tập trung Pomodoro kết hợp vòng tiến độ SVG và số Thụy Sĩ chạy thật.",
    jsx: `<FocusTimer initialMinutes={25} />`,
    render: () => <FocusTimer />,
  },
  {
    slug: "project-checklist",
    kind: "block",
    category: "workspace",
    title: "ProjectChecklist",
    descriptionEn: "Numbered technical progress checklist with live completion progress bar and inline add.",
    descriptionVi: "Bảng kiểm tiến độ đánh số kỹ thuật kèm thanh phần trăm và thêm mục trực tiếp.",
    jsx: `<ProjectChecklist />`,
    render: () => <ProjectChecklist />,
  },
  {
    slug: "export-panel",
    kind: "block",
    category: "workspace",
    title: "ExportPanel",
    descriptionEn: "Live SVG, JSON, and CSS variable exporter with formatted preview, copy, and file download.",
    descriptionVi: "Bảng xuất tệp SVG/JSON/CSS trực tiếp kèm xem trước, sao chép và tải xuống.",
    jsx: `<ExportPanel artifactName="forma-specimen" />`,
    render: () => <ExportPanel />,
  },
  {
    slug: "palette-picker",
    kind: "block",
    category: "workspace",
    title: "PalettePicker",
    descriptionEn: "Curated Kandinsky, Swiss Signal, Neo-Brutal, TUI, and Kunsthalle palette selector with hex swatches.",
    descriptionVi: "Bộ chọn bảng màu Kandinsky/Swiss/Brutal/TUI kèm mã hex trực quan.",
    jsx: `<PalettePicker />`,
    render: () => <PalettePicker />,
  },
  {
    slug: "audio-deck",
    kind: "block",
    category: "workspace",
    title: "AudioDeck",
    descriptionEn: "Bauhaus geometric Web Audio deck with animated equalizer columns and real mechanical cue playback.",
    descriptionVi: "Trình phát âm thanh hình học Bauhaus kèm sóng cột và phát tín hiệu Web Audio thật.",
    jsx: `<AudioDeck />`,
    render: () => <AudioDeck />,
  },
  {
    slug: "questionnaire",
    kind: "block",
    category: "workspace",
    title: "Questionnaire",
    descriptionEn: "Multi-step numbered 01 → 04 architectural onboarding wizard with progress bar and receipt.",
    descriptionVi: "Bảng hỏi nhiều bước đánh số 01 → 04 kèm thanh tiến độ và phiếu tóm tắt.",
    jsx: `<Questionnaire />`,
    render: () => <Questionnaire />,
  },

  // 8 SaaS, Marketing & Delight Blocks
  {
    slug: "pricing-table",
    kind: "block",
    category: "saas-delight",
    title: "PricingTable",
    descriptionEn: "Three-tier razor-sharp Swiss grid pricing table with Monthly/Annual toggle and tier selection.",
    descriptionVi: "Bảng giá 3 gói cấu trúc cột lưới sắc lẻm có chuyển Tháng/Năm.",
    jsx: `<PricingTable />`,
    span: "full",
    render: () => <PricingTable />,
  },
  {
    slug: "auth-card",
    kind: "block",
    category: "saas-delight",
    title: "AuthCard",
    descriptionEn: "Minimalist high-contrast authentication card supporting Credentials and 6-digit OTP modes.",
    descriptionVi: "Thẻ đăng nhập tối giản mạnh mẽ hỗ trợ mật khẩu và xác thực OTP 6 số.",
    jsx: `<AuthCard />`,
    render: () => <AuthCard />,
  },
  {
    slug: "marketing-showcase",
    kind: "block",
    category: "saas-delight",
    title: "MarketingShowcase",
    descriptionEn: "Kunsthalle exhibition Bento showcase grid with oversized Swiss numerals and asymmetric anchors.",
    descriptionVi: "Lưới Bento giới thiệu đậm chất triển lãm Kunsthalle với chữ số ngoại cỡ.",
    jsx: `<MarketingShowcase />`,
    span: "full",
    render: () => <MarketingShowcase />,
  },
  {
    slug: "kinetic-404",
    kind: "block",
    category: "saas-delight",
    title: "Kinetic404",
    descriptionEn: "Interactive exhibition 404 screen powered by a live Solari SplitFlapBoard and diagnostic flip.",
    descriptionVi: "Trang 404 tương tác kết hợp bảng lật SplitFlap và chuyển thông điệp chẩn đoán.",
    jsx: `<Kinetic404 />`,
    render: () => <Kinetic404 />,
  },
  {
    slug: "weather-grid-card",
    kind: "block",
    category: "saas-delight",
    title: "WeatherGridCard",
    descriptionEn: "Swiss meteorological data card with SVG wind compass vector, QNH pressure, and °C/°F switcher.",
    descriptionVi: "Thẻ thời tiết khí tượng chuẩn Thụy Sĩ có la bàn gió SVG, áp suất và đổi °C/°F.",
    jsx: `<WeatherGridCard />`,
    render: () => <WeatherGridCard />,
  },
  {
    slug: "folder-deck",
    kind: "block",
    category: "saas-delight",
    title: "FolderDeck",
    descriptionEn: "Numbered physical archive dossier tabs with crisp stacked folder switcher.",
    descriptionVi: "Tập hồ sơ lưu trữ đánh số tab DOS-01/02/03 sắc nét.",
    jsx: `<FolderDeck />`,
    render: () => <FolderDeck />,
  },
  {
    slug: "floating-dock",
    kind: "block",
    category: "saas-delight",
    title: "FloatingDock",
    descriptionEn: "Architectural quick-action floating dock with keyboard shortcut badges.",
    descriptionVi: "Thanh phím tắt nhanh nổi chuẩn kiến trúc với chỉ mục phím tắt.",
    jsx: `<FloatingDock />`,
    render: () => (
      <div className="flex justify-center py-4">
        <FloatingDock />
      </div>
    ),
  },
  {
    slug: "window-frame",
    kind: "block",
    category: "saas-delight",
    title: "WindowFrame",
    descriptionEn: "TUI/Brutal application window container with embedded header bar and minimize/expand controls.",
    descriptionVi: "Khung cửa sổ TUI/Brutal có tiêu đề nhúng viền và nút thu gọn/mở rộng thật.",
    jsx: `<WindowFrame title="FORMA.STUDIO" code="WIN-01">...</WindowFrame>`,
    render: () => <WindowFrame />,
  },

  // 3 Full-App Templates
  {
    slug: "template-agency-portfolio",
    kind: "block",
    category: "templates",
    title: "TemplateAgencyPortfolio",
    descriptionEn: "Complete Swiss graphic agency portfolio blueprint with numbered project index & kinetic headline.",
    descriptionVi: "Mẫu trang Portfolio phòng thiết kế đồ họa Thụy Sĩ hoàn chỉnh.",
    jsx: `<TemplateAgencyPortfolio locale="en" />`,
    span: "full",
    render: (locale) => <TemplateAgencyPortfolio locale={locale} />,
  },
  {
    slug: "template-ops-splitflap",
    kind: "block",
    category: "templates",
    title: "TemplateOpsSplitFlap",
    descriptionEn: "Complete realtime Split-Flap transit & ops control board combining SBB clock and live dispatch.",
    descriptionVi: "Mẫu bảng điều phối vận hành Split-Flap thời gian thực kèm đồng hồ SBB.",
    jsx: `<TemplateOpsSplitFlap locale="en" />`,
    span: "full",
    render: (locale) => <TemplateOpsSplitFlap locale={locale} />,
  },
  {
    slug: "template-financial-tui",
    kind: "block",
    category: "templates",
    title: "TemplateFinancialTui",
    descriptionEn: "Complete high-density Bloomberg/DevOps terminal blueprint with filterable index and live telemetry.",
    descriptionVi: "Mẫu terminal tài chính/DevOps mật độ cao hoàn chỉnh chuẩn TUI.",
    jsx: `<TemplateFinancialTui locale="en" />`,
    span: "full",
    render: (locale) => <TemplateFinancialTui locale={locale} />,
  },
  {
    slug: "template-tui-portfolio",
    kind: "block",
    category: "templates",
    title: "TemplateTuiPortfolio",
    descriptionEn: "Interactive terminal developer portfolio with executable shell commands (whoami, projects, stack, timeline, contact), project inspector, and persistent TUI status bar.",
    descriptionVi: "Mẫu portfolio lập trình viên phong cách terminal tương tác dòng lệnh (whoami, projects, stack, timeline, contact) kèm khung xem dự án.",
    jsx: `<TemplateTuiPortfolio locale="en" />`,
    span: "full",
    render: (locale) => <TemplateTuiPortfolio locale={locale} />,
  },
];
