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
    tagline: "Heavy 3px ink borders, 6px hard offset shadows & high-voltage acid yellow",
    taglineVi: "Viền đen dày 3px, bóng cứng 6px không mờ & khối vàng neon cực gắt",
    swatches: ["#ffe500", "#000000", "#ff5a36"],
  },
  tui: {
    id: "tui",
    name: "Terminal TUI",
    nameVi: "TUI Mật Độ Cao",
    era: "CLI · Bloomberg",
    tagline: "Obsidian console, box-drawing ┌─[ ]─┐ panes, inverted video & [KEY] hints",
    taglineVi: "Màn hình terminal tối, khung ┌─[ ]─┐ monospace, đảo màu & phím tắt [KEY]",
    swatches: ["#0a0e14", "#22e584", "#ffb000"],
  },
  poster: {
    id: "poster",
    name: "Kinetic Poster",
    nameVi: "Áp-Phích Động",
    era: "Kunsthalle · Now",
    tagline: "Monumental uppercase display, Cobalt/Vermilion bands & exhibition stamps",
    taglineVi: "Chữ in hoa ngoại cỡ, mảng Xanh Cobalt/Chu Sa & tem triển lãm động",
    swatches: ["#0038ff", "#ff4d00", "#07070b"],
  },
};
