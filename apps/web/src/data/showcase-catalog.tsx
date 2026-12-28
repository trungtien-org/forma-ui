import { SHOWCASE_UI_ITEMS } from "./showcase-ui";
import { SHOWCASE_BLOCK_ITEMS } from "./showcase-blocks";
import type { ShowcaseCategory, ShowcaseItem } from "./types";

export { SHOWCASE_UI_ITEMS, SHOWCASE_BLOCK_ITEMS };
export { CATEGORY_LABELS, type ShowcaseCategory, type ShowcaseItem } from "./types";

export const ALL_SHOWCASE_ITEMS: ShowcaseItem[] = [
  ...SHOWCASE_UI_ITEMS,
  ...SHOWCASE_BLOCK_ITEMS,
];

export const UI_CATEGORIES: ShowcaseCategory[] = [
  "foundation",
  "actions",
  "inputs",
  "display",
  "navigation",
  "overlays",
];

export const BLOCK_CATEGORIES: ShowcaseCategory[] = [
  "signature",
  "data-ops",
  "ai-dev",
  "workspace",
  "saas-delight",
  "templates",
];
