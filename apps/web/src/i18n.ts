export type Locale = "en" | "vi";

export type NavSection =
  | "overview"
  | "components"
  | "blocks"
  | "studios"
  | "templates"
  | "icons"
  | "skills";

export const COPY = {
  en: {
    brandSub: "SWISS · BAUHAUS · BRUTAL · TUI · POSTER",
    nav: {
      overview: "Overview",
      components: "Components (56)",
      blocks: "Blocks (48)",
      studios: "Studios",
      templates: "Templates",
      icons: "Icons (48)",
      skills: "Skills & MCP",
    },
    hero: {
      eyebrow: "OPEN-SOURCE GRAPHIC DESIGN SYSTEM · REACT 19 + TAILWIND V4 · 104 LIVE ITEMS",
      title: "Mathematical Precision & Kinetic Typography",
      subtitle:
        "One unified non-pixel React API transforming instantaneously across 5 iconic visual movements — Swiss Grid, Bauhaus Dessau, Neo-Brutalism, High-Density TUI & Kinetic Poster — with 104 live interactive components & blocks.",
      ctaComponents: "Explore 56 Base UI",
      ctaBlocks: "Explore 48 Blocks",
      ctaStudios: "Open Live Studios",
      ctaPalette: "Command Palette",
    },
    fiveMovementsTitle: "01 · Five Movements, One JSX API",
    fiveMovementsDesc:
      "Every component below runs identical React code inside a scoped <FormaProvider target=\"self\" />. Switch the global theme bar above or click any movement card to adopt it instantly.",
    liveMechanicsTitle: "02 · Mechanical Precision: Split-Flap & SBB 58.5s Clock",
    liveMechanicsDesc:
      "Engineered from Hans Hilfiker's 1944 Swiss Federal Railways clock (58.5-second sweep + 1.5-second hold at 12:00 + synchronous minute jump) and Solari di Udine hinged split-flap drums with zero-asset Web Audio acoustics.",
    gridManifestoTitle: "03 · Müller-Brockmann 12-Column Grid & EN/VI Type",
    gridManifestoDesc:
      "Space Grotesk + Be Vietnam Pro + IBM Plex Mono calibrated for English and Vietnamese stacked diacritics from 64px posters down to 11px TUI tables.",
    componentsTitle: "Base UI & Foundation Atlas (56 Live)",
    componentsSubtitle:
      "53 accessible Base UI primitives + 3 core foundation items — 100% interactive live previews with instant search, JSX code viewer, and copyable CLI install.",
    blocksTitle: "Swiss, Bauhaus, Kinetic & TUI Blocks (48 Live)",
    blocksSubtitle:
      "15 signature kinetic & graphic blocks + 30 App/Data/AI/Workspace/SaaS blocks + 3 full-app templates — zero pixel art, 100% live interactive showcase.",
    studiosTitle: "Signature Interactive Studios",
    studiosSubtitle:
      "Test Forma UI's mechanical split-flap board, DIN √2 Swiss poster composer with SVG export, and high-density TUI controls live in your browser.",
    templatesTitle: "Full-App Interactive Templates",
    templatesSubtitle:
      "Production-ready application blueprints built purely with Forma UI components and blocks.",
    iconsTitle: "Geometric Swiss SVG Icon Pack (48)",
    iconsSubtitle:
      "48 custom 24×24 mathematical vector icons with crisp 1.75px square-cap strokes. Click any icon to copy its React import.",
    skillsTitle: "AI-Native Ecosystem: CLI, Registry JSON, MCP & Skills",
    skillsSubtitle:
      "Distribute via standalone npm package or shadcn-compatible /r/*.json registry (104 items), connect @forma-ui/cli mcp to coding agents, and install 8 modular forma-* skills.",
  },
  vi: {
    brandSub: "THỤY SĨ · BAUHAUS · THÔ MỘC · TUI · ÁP-PHÍCH",
    nav: {
      overview: "Tổng quan",
      components: "Base UI (56)",
      blocks: "Blocks (48)",
      studios: "Studios",
      templates: "Mẫu ứng dụng",
      icons: "Biểu tượng (48)",
      skills: "Skills & MCP",
    },
    hero: {
      eyebrow: "HỆ THỐNG THIẾT KẾ ĐỒ HỌA MÃ NGUỒN MỞ · REACT 19 + TAILWIND V4 · 104 MỤC LIVE",
      title: "Độ Chính Xác Toán Học & Chữ Động Cơ Khí",
      subtitle:
        "Một API React thống nhất không pixel, chuyển hóa tức thì qua 5 trường phái đồ họa kinh điển — Lưới Thụy Sĩ, Bauhaus Dessau, Tân Thô Mộc, TUI Mật độ cao & Áp-phích Động — với 104 component & block tương tác thật.",
      ctaComponents: "Xem 56 Base UI",
      ctaBlocks: "Xem 48 Blocks",
      ctaStudios: "Mở Studio Trực tiếp",
      ctaPalette: "Bảng lệnh nhanh",
    },
    fiveMovementsTitle: "01 · Năm Trường Phái, Một Mã JSX Duy Nhất",
    fiveMovementsDesc:
      "Mỗi khung bên dưới chạy cùng một đoạn mã React bên trong <FormaProvider target=\"self\" /> cô lập. Nhấn vào bất kỳ trường phái nào để áp dụng ngay cho toàn trang.",
    liveMechanicsTitle: "02 · Cơ Khí Chuẩn Xác: Bảng Lật & Đồng Hồ SBB 58.5s",
    liveMechanicsDesc:
      "Mô phỏng chân thực đồng hồ đường sắt Thụy Sĩ SBB của Hans Hilfiker (quét 58.5 giây + dừng 1.5 giây tại 12:00 rồi nhảy phút đồng bộ) và bảng lật Solari di Udine kèm âm thanh Web Audio thuần.",
    gridManifestoTitle: "03 · Hệ Lưới 12 Cột Müller-Brockmann & Chữ Việt Chuẩn Xác",
    gridManifestoDesc:
      "Bộ ba Space Grotesk + Be Vietnam Pro + IBM Plex Mono tối ưu cho dấu chồng tiếng Việt sắc nét từ tiêu đề áp-phích 64px đến bảng dữ liệu TUI 11px.",
    componentsTitle: "Thư viện Base UI & Nền tảng (56 mục Live)",
    componentsSubtitle:
      "53 component nền tảng chuẩn tiếp cận + 3 gói lõi — 100% demo tương tác trực tiếp kèm tìm kiếm tức thì, xem mã JSX và sao chép lệnh CLI.",
    blocksTitle: "Thư viện 48 Blocks Swiss, Bauhaus, Kinetic & TUI",
    blocksSubtitle:
      "15 khối đồ họa cơ khí đặc trưng + 30 khối Data/Ops/AI/Workspace/SaaS + 3 mẫu ứng dụng hoàn chỉnh — thuần vector không pixel, 100% chạy thử trực tiếp.",
    studiosTitle: "Phòng Studio Tương tác Đặc trưng",
    studiosSubtitle:
      "Trải nghiệm trực tiếp bảng lật sân bay Split-Flap, trình thiết kế áp-phích Thụy Sĩ tỷ lệ DIN √2 xuất SVG, và bàn điều khiển TUI mật độ cao.",
    templatesTitle: "3 Mẫu Ứng dụng Hoàn chỉnh Tương tác được",
    templatesSubtitle:
      "Các bản mẫu ứng dụng thực tế xây dựng hoàn toàn bằng component và block của Forma UI.",
    iconsTitle: "Bộ 48 Biểu tượng SVG Hình học Thụy Sĩ",
    iconsSubtitle:
      "48 biểu tượng vector lưới 24×24 sắc nét chuẩn hình học. Nhấn vào bất kỳ biểu tượng nào để sao chép JSX.",
    skillsTitle: "Hệ sinh thái AI-Native: CLI, Registry JSON, MCP & Skills",
    skillsSubtitle:
      "Phân phối song song gói npm độc lập và Registry JSON tương thích shadcn (104 mục tại /r/*.json), tích hợp sẵn MCP Server stdio và 8 AI Skills mô-đun forma-*.",
  },
} as const;
