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
      kicker: "EXHIBITION NO. 04",
      defaultHeadline: "Architecture of Type & Form",
      defaultSubhead:
        "Asymmetric Swiss grids, constructive proportion, and contemporary typographic print.",
      defaultVenue: "Kunsthalle Pavilion · Hall B2, Zürich (Fictional Demo)",
      defaultDate: "14.05 — 28.06.2026",
      libraryIntro:
        "Forma UI — React 19 + Tailwind v4 typographic component system across 5 graphic movements.",
      presets: [
        {
          id: "editorial",
          label: "Exhibition 04",
          kicker: "EXHIBITION NO. 04",
          headline: "Architecture of Type & Form",
          subhead:
            "Asymmetric Swiss grids, constructive proportion, and contemporary typographic print.",
          venue: "Kunsthalle Pavilion · Hall B2, Zürich (Fictional Demo)",
          date: "14.05 — 28.06.2026",
        },
        {
          id: "vietnamese",
          label: "VI Long + & < >",
          kicker: "TRIỂN LÃM CHỮ VIỆT · SỐ 07",
          headline: "Triển lãm Chữ Việt Ế Ộ Ữ Ẫ & Nhịp <Lưới> > Khối",
          subhead:
            "Khảo sát dấu chồng tiếng Việt ở khổ áp phích cùng ký tự đặc biệt &, <, >.",
          venue: "Nhà trưng bày Ánh Sáng · Phòng B2, Sài Gòn (Mẫu minh họa)",
          date: "08.09 — 30.10.2026",
        },
        {
          id: "salon",
          label: "Dessau Salon",
          kicker: "SALON DESSAU · 1925–2026",
          headline: "Sound, Plane & Primary Geometry",
          subhead:
            "A constructive dialogue between mechanical cadence and primary color fields.",
          venue: "Atelier Dessau · North Wing (Fictional Demo)",
          date: "02.11 — 18.12.2026",
        },
      ],
      movementLabel: "Graphic Movement",
      headlineLabel: "Exhibition Title",
      venueLabel: "Venue (Fictional)",
      dateLabel: "Dates",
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
      kicker: "TRIỂN LÃM SỐ 04",
      defaultHeadline: "Kiến trúc Chữ & Hình khối",
      defaultSubhead:
        "Lưới bất đối xứng Thụy Sĩ, tỷ lệ kiến tạo và nghệ thuật in ấn chữ đương đại.",
      defaultVenue: "Nhà trưng bày Ánh Sáng · Phòng B2, Sài Gòn (Mẫu minh họa)",
      defaultDate: "14.05 — 28.06.2026",
      libraryIntro:
        "Forma UI — Hệ thống thành phần chữ & lưới React 19 + Tailwind v4 chuyển đổi 5 trường phái đồ họa.",
      presets: [
        {
          id: "editorial",
          label: "Triển lãm 04",
          kicker: "TRIỂN LÃM SỐ 04",
          headline: "Kiến trúc Chữ & Hình khối",
          subhead:
            "Lưới bất đối xứng Thụy Sĩ, tỷ lệ kiến tạo và nghệ thuật in ấn chữ đương đại.",
          venue: "Nhà trưng bày Ánh Sáng · Phòng B2, Sài Gòn (Mẫu minh họa)",
          date: "14.05 — 28.06.2026",
        },
        {
          id: "vietnamese",
          label: "Chữ Việt dài & < >",
          kicker: "TRIỂN LÃM CHỮ VIỆT · SỐ 07",
          headline: "Triển lãm Chữ Việt Ế Ộ Ữ Ẫ & Nhịp <Lưới> > Khối",
          subhead:
            "Khảo sát dấu chồng tiếng Việt ở khổ áp phích cùng ký tự đặc biệt &, <, > không vỡ nét.",
          venue: "Nhà trưng bày Ánh Sáng · Phòng B2, Sài Gòn (Mẫu minh họa)",
          date: "08.09 — 30.10.2026",
        },
        {
          id: "salon",
          label: "Salon Dessau",
          kicker: "SALON DESSAU · 1925–2026",
          headline: "Âm thanh, Mặt phẳng & Hình học",
          subhead:
            "Đối thoại cấu trúc giữa nhịp điệu cơ khí và ba mảng màu nguyên bản Kandinsky.",
          venue: "Xưởng Nghệ thuật Dessau · Sảnh Bắc (Mẫu minh họa)",
          date: "02.11 — 18.12.2026",
        },
      ],
      movementLabel: "Trường phái đồ họa",
      headlineLabel: "Tên triển lãm",
      venueLabel: "Địa điểm (hư cấu)",
      dateLabel: "Thời gian",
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
