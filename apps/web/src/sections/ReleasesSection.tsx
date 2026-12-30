import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@trungtien-org/forma-ui";
import { COPY, type Locale } from "../i18n";

interface ReleaseEntry {
  version: string;
  date: string;
  tag: string;
  titleEn: string;
  titleVi: string;
  summaryEn: string;
  summaryVi: string;
  highlightsEn: string[];
  highlightsVi: string[];
}

const RELEASES: ReleaseEntry[] = [
  {
    version: "v2.4.0",
    date: "2026-12-30",
    tag: "LATEST",
    titleEn: "12 Micro-Components, Motion & Craft Overhaul (117 Registry Items)",
    titleVi: "12 Micro-Components Mới, Đại tu Thẩm mỹ & Motion (117 Mục Registry)",
    summaryEn:
      "Comprehensive craft overhaul across all 5 movements × Light/Dark plus 12 new zero-bloat geometric micro-components, passing all 7 strict UI quality checkers with 0 issues.",
    summaryVi:
      "Đại tu thẩm mỹ toàn diện trên cả 5 trường phái × Sáng/Tối và bổ sung 12 micro-components hình học mới, đạt 0 lỗi trên cả 7 bộ kiểm chứng kỹ thuật UI.",
    highlightsEn: [
      "Added 12 new micro-components: SegmentedControl, NumberStepper, StatusDot, IndexCallout, CopyField, InlineEdit, AvatarGroup, GeometricRating, SteppedSparkline, GridMeter, EmptyState, and SplitPane (117/117 registry items).",
      "Introduced 4-tier movement-calibrated motion tokens (--forma-dur-fast/base/slow/glide), width-stable .forma-text-swap, compositor .forma-skeleton shimmer, .forma-fold, color-scheme sync, and 1-frame data-forma-switching guard.",
      "Reduced nested border depth across Hero, KPI strips, and docs; widened Bauhaus desktop hero copy column (5/7); fixed Vietnamese diacritic breathing room on Poster/Brutal; wrapped hover transforms in @media (hover: hover) and (pointer: fine).",
      "Added 1-tap mobile 5-movement quick strip in header, 44×44px coarse-pointer touch targets, and 16px mobile input font sizes across forms.",
      "Achieved 0 findings across all 7 strict UI checkers (accessibility, alignment, data-presentation, motion-choreography, surface-theming, responsive, loading-states).",
    ],
    highlightsVi: [
      "Bổ sung 12 micro-components mới: SegmentedControl, NumberStepper, StatusDot, IndexCallout, CopyField, InlineEdit, AvatarGroup, GeometricRating, SteppedSparkline, GridMeter, EmptyState và SplitPane (117/117 mục registry).",
      "Thêm 4 bậc tốc độ chuyển động theo từng trường phái (--forma-dur-fast/base/slow/glide), .forma-text-swap chống giật chiều rộng, shimmer compositor .forma-skeleton, .forma-fold, color-scheme và chống transition storm 1 frame.",
      "Giảm chồng lớp viền tại Hero/KPI/Docs, mở rộng cột nội dung Hero Bauhaus (5/7), nới khoảng thở dấu tiếng Việt trên Poster/Brutal, bọc hover transform trong @media (hover: hover) and (pointer: fine).",
      "Thêm dải đổi nhanh 5 trường phái 1 chạm trên mobile, vùng chạm 44×44px cho màn hình cảm ứng và font input >= 16px chống auto-zoom iOS.",
      "Đạt 0 lỗi trên cả 7 bộ kiểm chứng nghiêm ngặt (accessibility, alignment, data-presentation, motion-choreography, surface-theming, responsive, loading-states).",
    ],
  },
  {
    version: "v2.3.0",
    date: "2026-12-29",
    tag: "BENCHMARK",
    titleEn: "Competitor Benchmark Polish, Departure Split-Flap, Caliper Swiss Grid & Full Open-Source Docs",
    titleVi: "Tinh chỉnh Đồ họa từ Khảo sát Đối thủ, Bảng Lật Departure, Thước Caliper Swiss & README Chuẩn Mở",
    summaryEn:
      "Distilled direct visual benchmarking across 9 graphic, brutalist, TUI, and kinetic libraries into mechanical Split-Flap upgrades, caliper Swiss precision, global keyboard hotkeys, and a comprehensive open-source README.",
    summaryVi:
      "Chắt lọc từ khảo sát trực tiếp 9 thư viện đối thủ vào nâng cấp cơ khí cho SplitFlapBoard, lưới Swiss kèm thước caliper, phím tắt toàn trang [1–5]/M/G và bộ tài liệu README đầy đủ.",
    highlightsEn: [
      "Published docs/competitor-study.md benchmarking Bruto UI, BoldKit, stream/ui, Standard, Ely NSH UI, AsciiUI, BotMR Toolpack, KODRANKA, and Inth Relay via direct Playwright visual inspection.",
      "Upgraded SplitFlapBoard with machined upper/lower half-tile depth shading, per-row accent ink (rowAccents), high-contrast departure banner variant (variant='departure'), and inline Web Audio sound toggle (showSoundToggle).",
      "Added 'mechanical' kinetic mode and Swiss indexTag markers to KineticHeadline, plus architectural right-edge caliper ticks & sheet registration to SwissGridSystem.",
      "Added global keyboard ergonomics (1–5 instant movement switching, M Light/Dark, G 12-col Swiss Grid overlay) and an interactive '1 API · Toggle Neo-Brutal ↔ Swiss + Exclusive Bauhaus' proof strip on the Overview page.",
      "Rewrote root README.md and package READMEs with fresh visually-verified v2.3.0 screenshots, full 105-item catalog linked to /docs/:slug, AI-Native MCP/Skills guide, and the 7-library trungtien-org ecosystem table.",
    ],
    highlightsVi: [
      "Xuất bản docs/competitor-study.md đối chiếu trực tiếp 9 đối thủ (Bruto UI, BoldKit, stream/ui, Standard, Ely NSH UI, AsciiUI, BotMR Toolpack, KODRANKA, Inth Relay) qua ảnh chụp trình duyệt thật.",
      "Nâng cấp SplitFlapBoard với chiều sâu nửa ô trên/dưới cơ khí, nhấn màu từng dòng (rowAccents), thanh tiêu đề sân bay độ tương phản cao (variant='departure') và nút bật/tắt âm thanh SFX tích hợp ngay trên bảng.",
      "Bổ sung hiệu ứng 'mechanical' & nhãn chỉ mục indexTag cho KineticHeadline, cùng thước đo caliper cạnh phải & thanh đăng ký trang cho SwissGridSystem.",
      "Thêm phím tắt toàn cục [1–5] đổi 5 trường phái tức thì, [M] đổi Sáng/Tối, [G] bật/tắt lưới 12 cột và thanh trải nghiệm trực tiếp 'Bật/Tắt Neo-Brutal ↔ Swiss + Bauhaus độc quyền' trên trang chủ.",
      "Viết lại toàn diện README.md & README các gói con với 5 ảnh chụp thật v2.3.0, danh mục đủ 105 mục liên kết thẳng /docs/:slug, hướng dẫn AI-Native MCP/Skills và bảng 7 thư viện hệ sinh thái trungtien-org.",
    ],
  },
  {
    version: "v2.2.0",
    date: "2026-12-29",
    tag: "FOUNDATION",
    titleEn: "Production Registry, Scoped Packages, SPA Docs & Neo-Brutal Dark Overhaul",
    titleVi: "Chuẩn hóa Registry shadcn, Đổi Scope @trungtien-org/*, Docs SPA & Neo-Brutal Dark",
    summaryEn:
      "Full distribution, accessibility, and structural layout upgrade across all 105 items, 5 movements, CLI/MCP, and bilingual docs.",
    summaryVi:
      "Đại tu toàn diện khâu phân phối, tiếp cận a11y, cấu trúc bố cục 5 trường phái, CLI/MCP độc lập và trang tài liệu chi tiết cho 105 mục.",
    highlightsEn: [
      "Renamed packages to @trungtien-org/forma-ui and @trungtien-org/forma-ui-cli (v2.2.0), bundled MIT LICENSE, and promoted working npx shadcn@latest add commands.",
      "Rewrote build-registry.mjs: 100% full-URL registryDependencies, automatic @/lib/forma/* and @/components/ui/forma/* alias rewrites, verified with real Vite+React+Tailwind v4 shadcn install.",
      "Bundled dist/assets/ (r/*.json, skills/, llms.txt) inside CLI so CLI & MCP run 100% independently from /tmp.",
      "Added real SPA Router with 105 dedicated /docs/:slug pages, /releases, Kinetic404 on unknown routes, favicon.svg, OG meta, robots.txt, and sitemap.xml.",
      "Added TemplateTuiPortfolio (Terminal Portfolio template, 4 templates total) and redesigned glare-free Neo-Brutal Dark + Bauhaus Constructivist asymmetric layouts.",
      "Achieved 0 issues across all 5 Knowns UI Skills checkers (accessibility, alignment, data-presentation, motion-choreography, surface-theming), OS prefers-reduced-motion sync, <html lang> updates, and compact 390px mobile header.",
    ],
    highlightsVi: [
      "Đổi sang scope @trungtien-org/forma-ui & @trungtien-org/forma-ui-cli (v2.2.0), bổ sung LICENSE MIT, xóa lệnh npm install forma-ui dễ cài nhầm và đưa lệnh npx shadcn@latest add lên đầu.",
      "Nâng cấp build-registry.mjs: 100% registryDependencies là URL đầy đủ, tự rewrite import sang @/lib/forma/* & @/components/ui/forma/*, kiểm chứng cài thật trên dự án Vite+React+Tailwind v4.",
      "Nhúng sẵn dist/assets/ (r/*.json, skills/, llms.txt) vào CLI để CLI & MCP chạy độc lập 100% ngoài monorepo (kiểm chứng từ /tmp).",
      "Thêm SPA Router thật với 105 trang chi tiết /docs/:slug, trang /releases, trang 404 Kinetic404, favicon.svg, OG meta, robots.txt và sitemap.xml.",
      "Thêm mẫu Terminal Portfolio (template-tui-portfolio, nâng tổng lên 4 templates), thiết kế lại Neo-Brutal Dark dịu mắt và bố cục Bauhaus bất đối xứng.",
      "Đạt 0 lỗi trên cả 5 bộ kiểm chứng Knowns UI Skills (knu-*), tự động đồng bộ prefers-reduced-motion của OS, cập nhật <html lang>, tối ưu header mobile 390px.",
    ],
  },
  {
    version: "v2.1.0",
    date: "2026-12-29",
    tag: "VISUALS",
    titleEn: "5 Graphic Movements Visual Differentiation",
    titleVi: "Phân tách Bản sắc Thị giác 5 Trường phái",
    summaryEn:
      "Introduced 5 distinct side-by-side museum mini-posters and stronger visual tokens across Swiss, Bauhaus, Brutal, TUI, and Poster.",
    summaryVi:
      "Bổ sung 5 áp-phích đối chiếu trực diện trên trang chủ và tăng cường bản sắc màu/viền/font cho 5 trường phái.",
    highlightsEn: [
      "Side-by-side 5 movement mini-posters with isolated <FormaProvider target='self' /> previews.",
      "High-contrast TUI box-drawing headers and Kunsthalle Cobalt/Vermilion Poster showcase cards.",
    ],
    highlightsVi: [
      "5 áp-phích trường phái đặt cạnh nhau trong <FormaProvider target='self' /> cô lập.",
      "Thanh tiêu đề box-drawing cho TUI và thẻ triển lãm Cobalt/Vermilion cho Poster.",
    ],
  },
  {
    version: "v2.0.0",
    date: "2026-12-28",
    tag: "CATALOG",
    titleEn: "104 Live Components, Blocks & Automated Coverage Guard",
    titleVi: "Mở rộng 104 Component & Block Live kèm Kiểm tra Độ phủ",
    summaryEn:
      "Expanded the catalog to 53 Base UI components, 15 signature blocks, 30 App/Data/AI/SaaS blocks, and 3 full-app templates.",
    summaryVi:
      "Mở rộng thư viện lên 53 Base UI, 15 khối đặc trưng, 30 khối App/Data/AI/SaaS và 3 mẫu ứng dụng hoàn chỉnh.",
    highlightsEn: [
      "Added 30 Data, AI, Workspace, and SaaS blocks including DataTable, KanbanBoard, SwissChart, ExecutionTrace, and FullChat.",
      "Added verify-showcase-coverage.mjs ensuring 100% of registry items have live interactive demos.",
    ],
    highlightsVi: [
      "Bổ sung 30 khối Data, AI, Workspace và SaaS như DataTable, KanbanBoard, SwissChart, ExecutionTrace và FullChat.",
      "Bổ sung verify-showcase-coverage.mjs bảo đảm 100% mục registry có demo tương tác thật.",
    ],
  },
  {
    version: "v1.0.0",
    date: "2026-12-28",
    tag: "GENESIS",
    titleEn: "Initial Forma UI Release",
    titleVi: "Phát hành Khởi đầu Forma UI",
    summaryEn:
      "Launched the core non-pixel graphic architecture with SplitFlapBoard, SBB 58.5s+1.5s SwissRailwayClock, 48 geometric SVG icons, CLI, stdio MCP, and 8 AI skills.",
    summaryVi:
      "Ra mắt kiến trúc đồ họa không pixel với SplitFlapBoard, đồng hồ đường sắt SBB 58.5s+1.5s, 48 icon hình học, CLI, MCP stdio và 8 AI skills.",
    highlightsEn: [
      "5 graphic movements × Light/Dark via data-forma-theme and data-forma-mode.",
      "Zero-asset Web Audio mechanical acoustics and bilingual EN/VI grotesque typography stack.",
    ],
    highlightsVi: [
      "5 trường phái đồ họa × Sáng/Tối qua data-forma-theme và data-forma-mode.",
      "Âm thanh cơ khí Web Audio thuần và hệ chữ song ngữ EN/VI Space Grotesk + Be Vietnam Pro.",
    ],
  },
];

export function ReleasesSection({ locale }: { locale: Locale }) {
  const t = COPY[locale];

  return (
    <div className="flex flex-col gap-8">
      <header className="forma-section-head border-b border-[var(--forma-border)] pb-5">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="accent" dot>
            v2.4.0 LIVE
          </Badge>
          <Badge variant="outline">KEEP A CHANGELOG</Badge>
        </div>
        <h1 className="forma-display text-3xl sm:text-4xl font-bold text-[var(--forma-fg)]">
          {t.releasesTitle}
        </h1>
        <p className="max-w-3xl text-sm text-[var(--forma-muted)]">
          {t.releasesSubtitle}
        </p>
      </header>

      <div className="flex flex-col gap-6">
        {RELEASES.map((rel) => (
          <Card key={rel.version} index={rel.version}>
            <CardHeader>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <Badge variant={rel.tag === "LATEST" ? "accent" : "outline"}>
                  {rel.tag}
                </Badge>
                <span className="forma-mono text-xs font-bold text-[var(--forma-muted)]">
                  {rel.date}
                </span>
              </div>
              <CardTitle className="text-xl sm:text-2xl">
                {locale === "vi" ? rel.titleVi : rel.titleEn}
              </CardTitle>
              <CardDescription>
                {locale === "vi" ? rel.summaryVi : rel.summaryEn}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="flex flex-col gap-2 text-sm text-[var(--forma-fg)]">
                {(locale === "vi" ? rel.highlightsVi : rel.highlightsEn).map(
                  (line, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                      <span
                        aria-hidden="true"
                        className="forma-mono text-xs font-bold text-[var(--forma-accent)] mt-0.5 shrink-0"
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span>{line}</span>
                    </li>
                  ),
                )}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
