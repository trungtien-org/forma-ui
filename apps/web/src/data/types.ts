import type * as React from "react";
import type { Locale } from "../i18n";

export type ShowcaseCategory =
  | "foundation"
  | "actions"
  | "inputs"
  | "display"
  | "navigation"
  | "overlays"
  | "signature"
  | "data-ops"
  | "ai-dev"
  | "workspace"
  | "saas-delight"
  | "templates";

export interface ShowcaseItem {
  slug: string;
  kind: "style" | "ui" | "block";
  category: ShowcaseCategory;
  title: string;
  descriptionEn: string;
  descriptionVi: string;
  span?: "half" | "full";
  jsx: string;
  render: (locale: Locale) => React.ReactNode;
}

export const CATEGORY_LABELS: Record<
  ShowcaseCategory,
  { en: string; vi: string }
> = {
  foundation: { en: "Foundation", vi: "Nền tảng" },
  actions: { en: "Actions & Triggers", vi: "Nút & Hành động" },
  inputs: { en: "Forms & Inputs", vi: "Biểu mẫu & Nhập liệu" },
  display: { en: "Data Display & Feedback", vi: "Hiển thị & Phản hồi" },
  navigation: { en: "Navigation & Layout", vi: "Điều hướng & Bố cục" },
  overlays: { en: "Overlays & Menus", vi: "Lớp phủ & Menu" },
  signature: { en: "Signature Graphic & Kinetic", vi: "Đồ họa & Chữ động đặc trưng" },
  "data-ops": { en: "Data & Operations", vi: "Dữ liệu & Vận hành" },
  "ai-dev": { en: "AI & Developer", vi: "AI & Lập trình" },
  workspace: { en: "Workspace & Productivity", vi: "Không gian & Năng suất" },
  "saas-delight": { en: "SaaS, Marketing & Delight", vi: "SaaS, Marketing & Khám phá" },
  templates: { en: "Full-App Templates", vi: "Mẫu ứng dụng hoàn chỉnh" },
};
