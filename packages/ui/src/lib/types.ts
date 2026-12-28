export type FormaTheme = "swiss" | "bauhaus" | "brutal" | "tui" | "poster";

export type FormaMode = "light" | "dark";

export type FormaDensity = "compact" | "balanced" | "exhibition";

export type FormaTarget = "root" | "self";

export type FormaSoundEffect =
  | "flapClack"
  | "keyClick"
  | "clockTick"
  | "confirm"
  | "alert";

export interface FormaThemeMeta {
  id: FormaTheme;
  name: string;
  nameVi: string;
  era: string;
  tagline: string;
  taglineVi: string;
  swatches: [string, string, string];
}

export const FORMA_THEMES: readonly FormaTheme[] = [
  "swiss",
  "bauhaus",
  "brutal",
  "tui",
  "poster",
] as const;

export const FORMA_THEME_META: Record<FormaTheme, FormaThemeMeta> = {
  swiss: {
    id: "swiss",
    name: "Swiss Grid",
    nameVi: "Lưới Thụy Sĩ",
    era: "Zürich · 1957",
    tagline: "International Typographic Style, 12-column exposed hairlines & Signal Red",
    taglineVi: "Phong cách Typographic Quốc tế, lưới 12 cột sắc mảnh & Đỏ Tín hiệu",
    swatches: ["#f6f5f2", "#0e0e0e", "#e1251b"],
  },
  bauhaus: {
    id: "bauhaus",
    name: "Bauhaus",
    nameVi: "Bauhaus Dessau",
    era: "Dessau · 1925",
    tagline: "Kandinsky color-shape triad, warm archival paper & architectural geometry",
    taglineVi: "Bộ ba màu-hình Kandinsky, giấy ấm cổ điển & cấu trúc hình học",
    swatches: ["#f5efe0", "#d62828", "#1d4ed8"],
  },
  brutal: {
    id: "brutal",
    name: "Neo-Brutal",
    nameVi: "Tân Thô Mộc",
    era: "Digital · 2024",
    tagline: "Heavy 3px ink borders, zero-blur hard offset shadows & tactile press",
    taglineVi: "Viền mực dày 3px, bóng đổ cứng không mờ & phản hồi nhấn cơ học",
    swatches: ["#fffdf5", "#000000", "#ffde00"],
  },
  tui: {
    id: "tui",
    name: "Terminal TUI",
    nameVi: "TUI Mật Độ Cao",
    era: "CLI · Bloomberg",
    tagline: "Monospace box-drawing panes, instant keybind hints & telemetry density",
    taglineVi: "Khung kẻ bảng monospace, phím tắt trực quan & mật độ dữ liệu tối đa",
    swatches: ["#080b0e", "#10b981", "#f59e0b"],
  },
  poster: {
    id: "poster",
    name: "Kinetic Poster",
    nameVi: "Áp-Phích Động",
    era: "Kunsthalle · Now",
    tagline: "Oversized exhibition display type, vermilion rules & editorial tension",
    taglineVi: "Chữ trưng bày ngoại cỡ, đường kẻ chu sa & nhịp điệu triển lãm",
    swatches: ["#fbfbf6", "#09090b", "#ff4d00"],
  },
};
