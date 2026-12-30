export type Locale = "en" | "vi";

export type NavSection =
  | "overview"
  | "components"
  | "blocks"
  | "studios"
  | "templates"
  | "icons"
  | "skills"
  | "releases";

export const APP_VERSION = "2.4.0";

export const COPY = {
  en: {
    brandSub: "SWISS · BAUHAUS · BRUTAL · TUI · POSTER",
    nav: {
      overview: "Overview",
      components: "Components (68)",
      blocks: "Blocks (49)",
      studios: "Studios",
      templates: "Templates (4)",
      icons: "Icons (48)",
      skills: "Skills & MCP",
      releases: "Releases",
    },
    hero: {
      eyebrow:
        "OPEN-SOURCE GRAPHIC DESIGN SYSTEM · REACT 19 + TAILWIND V4 · 117 SHADCN-READY ITEMS",
      title: "Mathematical Precision & Kinetic Typography",
      subtitle:
        "One unified non-pixel React API transforming instantaneously across 5 iconic visual movements — Swiss Grid, Bauhaus Dessau, Neo-Brutalism, High-Density TUI & Kinetic Poster — with 117 shadcn-ready components, blocks, and templates.",
      ctaComponents: "Explore 68 Base UI",
      ctaBlocks: "Explore 49 Blocks",
      ctaStudios: "Live Studios",
      ctaPalette: "Palette",
      installLabel: "INSTALL IMMEDIATELY VIA SHADCN REGISTRY",
      stats: [
        { k: "MOVEMENTS", v: "05 × 2" },
        { k: "SHADCN REGISTRY", v: "117/117" },
        { k: "UI / BLOCKS", v: "68 / 49" },
        { k: "SVG + MCP", v: "48 + 08" },
      ],
      ticker: [
        { label: "01 SWISS", value: "12-COL HAIRLINE", delta: "0PX", tone: "neutral" as const },
        { label: "02 BAUHAUS", value: "KANDINSKY TRIAD", delta: "1925", tone: "up" as const },
        { label: "03 BRUTAL", value: "3PX + CALIBRATED DARK", delta: "RAW", tone: "neutral" as const },
        { label: "04 TUI", value: "┌─[TERMINAL]─┐", delta: "[⌘K]", tone: "up" as const },
        { label: "05 POSTER", value: "COBALT × VERMILION", delta: "DIN √2", tone: "neutral" as const },
        { label: "VIETNAMESE", value: "BE VIETNAM PRO", delta: "DIACRITIC OK", tone: "up" as const },
      ],
    },
    fiveMovementsTitle: "01 · Five Movements, One JSX API",
    fiveMovementsDesc:
      "Every card below runs identical React code inside a scoped <FormaProvider target=\"self\" />. Switch the global theme bar above or click any movement card to transform both surfaces and page layout instantly.",
    liveMechanicsTitle: "02 · Mechanical Precision: Split-Flap & SBB 58.5s Clock",
    liveMechanicsDesc:
      "Engineered from Hans Hilfiker's 1944 Swiss Federal Railways clock (58.5-second sweep + 1.5-second hold at 12:00 + synchronous minute jump) and Solari di Udine hinged split-flap drums with zero-asset Web Audio acoustics.",
    gridManifestoTitle: "03 · Müller-Brockmann 12-Column Grid & EN/VI Type",
    gridManifestoDesc:
      "Space Grotesk + Be Vietnam Pro + IBM Plex Mono calibrated for English and Vietnamese stacked diacritics from 64px posters down to 11px TUI tables.",
    componentsTitle: "Base UI & Foundation Atlas (68 Live)",
    componentsSubtitle:
      "65 accessible Base UI primitives (including 12 v2.4 micro-components) + 3 core foundation items — 100% interactive live previews, dedicated /docs/:slug pages, and copyable shadcn install commands.",
    blocksTitle: "Swiss, Bauhaus, Kinetic, TUI Blocks & Templates (49 Live)",
    blocksSubtitle:
      "15 signature kinetic & graphic blocks + 30 App/Data/AI/Workspace/SaaS blocks + 4 full-app templates (including Terminal Portfolio) — zero pixel art, 100% live interactive showcase.",
    studiosTitle: "Signature Interactive Studios",
    studiosSubtitle:
      "Test Forma UI's mechanical split-flap board, DIN √2 Swiss poster composer with SVG export, and high-density TUI controls live in your browser.",
    templatesTitle: "4 Full-App Interactive Templates",
    templatesSubtitle:
      "Production-ready application blueprints — including the new interactive Terminal Portfolio — built purely with Forma UI components and blocks.",
    iconsTitle: "Geometric Swiss SVG Icon Pack (48)",
    iconsSubtitle:
      "48 custom 24×24 mathematical vector icons with crisp square-cap strokes (2px optical grid). Click any icon to copy its React import.",
    skillsTitle: "AI-Native Ecosystem: shadcn Registry, Standalone CLI, MCP & Skills",
    skillsSubtitle:
      "Install any of the 117 items immediately via shadcn Registry JSON (/r/*.json), run the standalone @trungtien-org/forma-ui-cli & stdio MCP server, and adopt 8 modular forma-* skills.",
    releasesTitle: "Releases & Changelog",
    releasesSubtitle:
      "Versioned release history for Forma UI — synchronized across packages, registry JSON, CLI, MCP server, and bilingual documentation.",
  },
  vi: {
    brandSub: "THỤY SĨ · BAUHAUS · THÔ MỘC · TUI · ÁP-PHÍCH",
    nav: {
      overview: "Tổng quan",
      components: "Base UI (68)",
      blocks: "Blocks (49)",
      studios: "Studios",
      templates: "Mẫu (4)",
      icons: "Icons (48)",
      skills: "Skills & MCP",
      releases: "Phát hành",
    },
    hero: {
      eyebrow:
        "HỆ THỐNG THIẾT KẾ ĐỒ HỌA MÃ NGUỒN MỞ · REACT 19 + TAILWIND V4 · 117 MỤC CHUẨN SHADCN",
      title: "Độ Chính Xác Toán Học & Chữ Động Cơ Khí",
      subtitle:
        "Một API React thống nhất không pixel, chuyển hóa tức thì qua 5 trường phái đồ họa kinh điển — Lưới Thụy Sĩ, Bauhaus Dessau, Tân Thô Mộc, TUI Mật độ cao & Áp-phích Động — với 117 component, block và mẫu ứng dụng cài trực tiếp qua shadcn.",
      ctaComponents: "Xem 68 Base UI",
      ctaBlocks: "Xem 49 Blocks",
      ctaStudios: "Studio",
      ctaPalette: "Bảng lệnh",
      installLabel: "CÀI CHẠY THẬT NGAY QUA SHADCN REGISTRY",
      stats: [
        { k: "TRƯỜNG PHÁI", v: "05 × 2" },
        { k: "REGISTRY LIVE", v: "117/117" },
        { k: "UI / BLOCKS", v: "68 / 49" },
        { k: "SVG + MCP", v: "48 + 08" },
      ],
      ticker: [
        { label: "01 THỤY SĨ", value: "LƯỚI 12 CỘT 1PX", delta: "0PX", tone: "neutral" as const },
        { label: "02 BAUHAUS", value: "BỘ BA KANDINSKY", delta: "1925", tone: "up" as const },
        { label: "03 THÔ MỘC", value: "VIỀN 3PX · DARK DỊU MẮT", delta: "RAW", tone: "neutral" as const },
        { label: "04 TUI", value: "┌─[TERMINAL]─┐", delta: "[⌘K]", tone: "up" as const },
        { label: "05 ÁP-PHÍCH", value: "COBALT × CHU SA", delta: "DIN √2", tone: "neutral" as const },
        { label: "CHỮ VIỆT", value: "BE VIETNAM PRO", delta: "RÕ DẤU", tone: "up" as const },
      ],
    },
    fiveMovementsTitle: "01 · Năm Trường Phái, Một Mã JSX Duy Nhất",
    fiveMovementsDesc:
      "Mỗi khung bên dưới chạy cùng một đoạn mã React bên trong <FormaProvider target=\"self\" /> cô lập. Nhấn vào bất kỳ trường phái nào để biến đổi cả bề mặt lẫn bố cục toàn trang ngay lập tức.",
    liveMechanicsTitle: "02 · Cơ Khí Chuẩn Xác: Bảng Lật & Đồng Hồ SBB 58.5s",
    liveMechanicsDesc:
      "Mô phỏng chân thực đồng hồ đường sắt Thụy Sĩ SBB của Hans Hilfiker (quét 58.5 giây + dừng 1.5 giây tại 12:00 rồi nhảy phút đồng bộ) và bảng lật Solari di Udine kèm âm thanh Web Audio thuần.",
    gridManifestoTitle: "03 · Hệ Lưới 12 Cột Müller-Brockmann & Chữ Việt Chuẩn Xác",
    gridManifestoDesc:
      "Bộ ba Space Grotesk + Be Vietnam Pro + IBM Plex Mono tối ưu cho dấu chồng tiếng Việt sắc nét từ tiêu đề áp-phích 64px đến bảng dữ liệu TUI 11px.",
    componentsTitle: "Thư viện Base UI & Nền tảng (68 mục Live)",
    componentsSubtitle:
      "65 component nền tảng chuẩn tiếp cận (gồm 12 micro-components mới v2.4) + 3 gói lõi — 100% demo tương tác trực tiếp, trang tài liệu chi tiết /docs/:slug riêng và lệnh cài shadcn chạy thật.",
    blocksTitle: "Thư viện 49 Blocks & Mẫu Ứng dụng (Swiss, Bauhaus, TUI)",
    blocksSubtitle:
      "15 khối đồ họa cơ khí đặc trưng + 30 khối Data/Ops/AI/Workspace/SaaS + 4 mẫu ứng dụng hoàn chỉnh (gồm Portfolio Terminal) — thuần vector không pixel.",
    studiosTitle: "Phòng Studio Tương tác Đặc trưng",
    studiosSubtitle:
      "Trải nghiệm trực tiếp bảng lật sân bay Split-Flap, trình thiết kế áp-phích Thụy Sĩ tỷ lệ DIN √2 xuất SVG, và bàn điều khiển TUI mật độ cao.",
    templatesTitle: "4 Mẫu Ứng dụng Hoàn chỉnh Tương tác được",
    templatesSubtitle:
      "Các bản mẫu ứng dụng thực tế — bao gồm mẫu Portfolio Terminal mới theo nhu cầu cộng đồng — xây dựng hoàn toàn bằng component và block của Forma UI.",
    iconsTitle: "Bộ 48 Biểu tượng SVG Hình học Thụy Sĩ",
    iconsSubtitle:
      "48 biểu tượng vector lưới 24×24 sắc nét chuẩn hình học. Nhấn vào bất kỳ biểu tượng nào để sao chép JSX.",
    skillsTitle: "Hệ sinh thái AI-Native: Registry shadcn, CLI Độc lập, MCP & Skills",
    skillsSubtitle:
      "Cài bất kỳ mục nào trong 117 mục qua shadcn Registry JSON (/r/*.json), chạy CLI & MCP độc lập (@trungtien-org/forma-ui-cli) và cài đặt 8 AI Skills mô-đun forma-*.",
    releasesTitle: "Lịch sử Phát hành & Thay đổi",
    releasesSubtitle:
      "Nhật ký phiên bản đồng bộ cho toàn bộ hệ sinh thái Forma UI — package, Registry JSON, CLI, MCP server và tài liệu song ngữ.",
  },
} as const;
