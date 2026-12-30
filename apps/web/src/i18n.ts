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
    brandSub: "Typographic UI System",
    nav: {
      overview: "Overview",
      components: "Components",
      blocks: "Blocks",
      studios: "Studios",
      templates: "Templates",
      icons: "Icons",
      skills: "CLI & MCP",
      releases: "Releases",
    },
    workshop: {
      kicker: "POSTER WORKSHOP · LIVE SPECIMEN",
      defaultHeadline: "Form, Grid & Kinetic Type",
      defaultSubhead:
        "One React 19 + Tailwind v4 component system across five graphic movements — edit this poster live, shift the scale, or switch movements.",
      presets: [
        {
          id: "editorial",
          label: "Editorial",
          headline: "Form, Grid & Kinetic Type",
          subhead:
            "One React 19 + Tailwind v4 component system across five graphic movements.",
        },
        {
          id: "vietnamese",
          label: "Tiếng Việt (diacritics)",
          headline: "Kiến trúc chữ Việt rõ dấu — Ế, Ộ, Ữ, Ẫ",
          subhead:
            "Thử nghiệm dòng chữ dài và dấu chồng tiếng Việt trên hệ lưới Thụy Sĩ không bị cắt nét.",
        },
        {
          id: "zurich",
          label: "Zürich 1957",
          headline: "Zürich 1957 · Dessau 1925",
          subhead:
            "Asymmetric 12-column Swiss poster geometry paired with Kandinsky color planes.",
        },
      ],
      movementLabel: "Graphic Movement",
      headlineLabel: "Poster Headline",
      scaleLabel: "Type Scale",
      densityLabel: "Layout Rhythm",
      gridLabel: "12-Col Grid",
      modeLabel: "Appearance",
      resetLabel: "Reset",
      ctaBrowse: "Browse Catalog",
      ctaStudios: "Open Studios",
    },
    movementsSection: {
      eyebrow: "FIVE MOVEMENTS · ONE JSX API",
      title: "Same interactive controls, five distinct graphic languages",
      desc: "Each panel renders identical Forma UI primitives inside an isolated <FormaProvider target=\"self\" />. Test real buttons, switches, and inputs, or activate a movement for the entire workspace.",
    },
    mechanicsSection: {
      eyebrow: "LIVE INSTRUMENTS & TYPOGRAPHY",
      title: "Mechanical displays, Swiss timekeeping & grid tools",
      desc: "Interactive Solari split-flap departures, Hans Hilfiker's 58.5s + 1.5s pause SBB railway clock, harmonic type scales, and an asymmetric 12-column caliper.",
    },
    developerSection: {
      eyebrow: "DEVELOPER & REGISTRY",
      title: "Install only what you need via shadcn Registry",
      desc: "Every registry item ships clean TypeScript source with rewritten imports and zero runtime lock-in. Counts below are computed directly from the generated registry.",
    },
    componentsTitle: "Type Specimen & Component Index",
    componentsSubtitle:
      "Accessible Base UI primitives and core foundation items with live interactive previews, dedicated /docs/:slug pages, and copyable shadcn install commands.",
    blocksTitle: "Graphic, Kinetic, TUI Blocks & Templates",
    blocksSubtitle:
      "Signature Swiss, Bauhaus, TUI, Data, AI, and Workspace blocks plus complete application templates — all interactive and theme-adaptive.",
    studiosTitle: "Interactive Design Studios",
    studiosSubtitle:
      "Compose DIN √2 Swiss posters with SVG export, choreograph mechanical split-flap departure boards, and calibrate harmonic type scales & grid calipers.",
    templatesTitle: "Full-App Blueprints",
    templatesSubtitle:
      "Complete interactive application layouts — Agency Exhibition, Split-Flap Ops Board, Financial TUI, and Terminal Developer Portfolio — built purely from Forma UI.",
    iconsTitle: "Geometric SVG Icon Atlas",
    iconsSubtitle:
      "48 mathematical 24×24 vector icons with crisp square-cap strokes. Click any icon to copy its React import.",
    skillsTitle: "CLI, Stdio MCP & AI Skills",
    skillsSubtitle:
      "Install items directly via shadcn Registry JSON, run the standalone @trungtien-org/forma-ui-cli and stdio MCP server, or load modular forma-* AI skills.",
    releasesTitle: "Releases & Changelog",
    releasesSubtitle:
      "Versioned release history synchronized across UI packages, shadcn registry JSON, CLI, MCP server, and bilingual docs.",
  },
  vi: {
    brandSub: "Hệ thống UI Chữ & Lưới",
    nav: {
      overview: "Tổng quan",
      components: "Thành phần",
      blocks: "Khối giao diện",
      studios: "Xưởng mẫu",
      templates: "Mẫu ứng dụng",
      icons: "Biểu tượng",
      skills: "CLI & MCP",
      releases: "Phát hành",
    },
    workshop: {
      kicker: "XƯỞNG ÁP PHÍCH CHỮ · MẪU TRỰC TIẾP",
      defaultHeadline: "Chữ, Lưới & Nhịp Cơ Khí",
      defaultSubhead:
        "Một bộ thành phần React 19 + Tailwind v4 chuyển hóa qua năm trường phái đồ họa — sửa trực tiếp tiêu đề áp phích, đổi cỡ chữ hoặc chuyển trường phái.",
      presets: [
        {
          id: "editorial",
          label: "Tiếng Việt chuẩn",
          headline: "Chữ, Lưới & Nhịp Cơ Khí",
          subhead:
            "Một bộ thành phần React 19 + Tailwind v4 chuyển hóa qua năm trường phái đồ họa.",
        },
        {
          id: "vietnamese",
          label: "Thử dấu dài",
          headline: "Kiến trúc chữ Việt rõ dấu — Ế, Ộ, Ữ, Ẫ",
          subhead:
            "Kiểm tra tiêu đề dài và dấu chồng tiếng Việt ở cỡ lớn trên lưới Thụy Sĩ bất đối xứng, không tràn hay cắt nét.",
        },
        {
          id: "zurich",
          label: "Zürich · Dessau",
          headline: "Zürich 1957 · Dessau 1925",
          subhead:
            "Hệ lưới áp phích 12 cột Thụy Sĩ kết hợp mảng hình học nguyên bản Bauhaus.",
        },
      ],
      movementLabel: "Trường phái đồ họa",
      headlineLabel: "Tiêu đề áp phích",
      scaleLabel: "Cỡ chữ tiêu đề",
      densityLabel: "Nhịp khoảng cách",
      gridLabel: "Lưới 12 cột",
      modeLabel: "Chế độ sáng/tối",
      resetLabel: "Đặt lại",
      ctaBrowse: "Mở danh mục",
      ctaStudios: "Mở xưởng mẫu",
    },
    movementsSection: {
      eyebrow: "NĂM TRƯỜNG PHÁI · MỘT API JSX",
      title: "Cùng một giao diện tương tác, năm ngôn ngữ thị giác riêng biệt",
      desc: "Mỗi khung bên dưới chạy đúng bộ thành phần Forma UI thật trong <FormaProvider target=\"self\" /> cô lập. Thử bấm nút, gạt công tắc hoặc áp dụng cho toàn trang.",
    },
    mechanicsSection: {
      eyebrow: "CÔNG CỤ CƠ KHÍ & TYPOGRAPHY",
      title: "Bảng lật cơ khí, đồng hồ SBB & thước đo chữ/lưới",
      desc: "Bảng lật khởi hành chuẩn Solari, đồng hồ đường sắt Thụy Sĩ quét 58.5s + dừng 1.5s, thang cỡ chữ hài hòa và thước đo lưới 12 cột tương tác.",
    },
    developerSection: {
      eyebrow: "DÀNH CHO LẬP TRÌNH VIÊN",
      title: "Cài đặt đúng phần cần dùng qua shadcn Registry",
      desc: "Mọi mục registry cung cấp mã nguồn TypeScript sạch, tự viết lại đường dẫn import và không khóa cứng runtime. Số liệu bên dưới đếm trực tiếp từ dữ liệu registry.",
    },
    componentsTitle: "Danh mục Thành phần & Mẫu chữ",
    componentsSubtitle:
      "Các thành phần Base UI chuẩn tiếp cận và gói nền tảng — có bản xem trước tương tác trực tiếp, trang tài liệu /docs/:slug riêng và lệnh cài shadcn.",
    blocksTitle: "Khối Giao diện Đồ họa, TUI & Mẫu Ứng dụng",
    blocksSubtitle:
      "Khối đặc trưng Swiss, Bauhaus, TUI, Dữ liệu, AI, Không gian làm việc và các mẫu ứng dụng hoàn chỉnh — tương tác trực tiếp trên 5 trường phái.",
    studiosTitle: "Xưởng Thiết kế Tương tác",
    studiosSubtitle:
      "Sáng tác áp phích Thụy Sĩ tỷ lệ DIN √2 xuất SVG, điều khiển bảng lật sân bay cơ khí và căn chỉnh thang chữ / thước lưới ngay trên trình duyệt.",
    templatesTitle: "Bản mẫu Ứng dụng Hoàn chỉnh",
    templatesSubtitle:
      "Bốn bố cục ứng dụng tương tác thực — Triển lãm Studio, Bảng điều hành Split-Flap, Terminal Tài chính và Portfolio Terminal — dựng thuần từ Forma UI.",
    iconsTitle: "Bộ 48 Biểu tượng SVG Hình học",
    iconsSubtitle:
      "48 biểu tượng vector lưới 24×24 sắc nét chuẩn hình học. Nhấn vào bất kỳ biểu tượng nào để sao chép JSX.",
    skillsTitle: "CLI Độc lập, Stdio MCP & AI Skills",
    skillsSubtitle:
      "Cài trực tiếp từng mục qua shadcn Registry JSON, chạy CLI & MCP độc lập (@trungtien-org/forma-ui-cli) hoặc nạp bộ 8 AI Skills mô-đun forma-*.",
    releasesTitle: "Lịch sử Phát hành",
    releasesSubtitle:
      "Nhật ký phiên bản đồng bộ giữa gói UI, Registry JSON, CLI, MCP server và tài liệu song ngữ.",
  },
} as const;
