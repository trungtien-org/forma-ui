/// <reference types="vite/client" />
import type { FormaMode, FormaTheme } from "@trungtien-org/forma-ui";
import type { Locale, NavSection } from "./i18n";

export type AppRoute =
  | { page: NavSection }
  | { page: "doc"; slug: string }
  | { page: "not-found"; pathname: string };

export interface RouteQueryState {
  theme: FormaTheme;
  mode: FormaMode;
  locale: Locale;
  grid: boolean;
}

const VALID_SECTIONS: NavSection[] = [
  "overview",
  "components",
  "blocks",
  "studios",
  "templates",
  "icons",
  "skills",
  "releases",
];

export function getBasePath(): string {
  const raw = import.meta.env.BASE_URL || "/";
  if (raw === "/" || raw === "./") return "";
  return raw.replace(/\/+$/, "");
}

export function stripBasePath(pathname: string): string {
  const base = getBasePath();
  let rel = pathname;
  if (base && rel.startsWith(base)) {
    rel = rel.slice(base.length);
  }
  if (!rel.startsWith("/")) {
    rel = `/${rel}`;
  }
  if (rel.length > 1 && rel.endsWith("/")) {
    rel = rel.slice(0, -1);
  }
  return rel;
}

export function parseRoute(pathname: string, search: string): AppRoute {
  const rel = stripBasePath(pathname);
  const params = new URLSearchParams(search);

  // Backwards-compatible ?item=<slug> and ?section=<name>
  const queryItem = params.get("item");
  if (queryItem) {
    return { page: "doc", slug: queryItem };
  }

  if (rel === "/" || rel === "/index.html") {
    const rawSection = params.get("section");
    if (rawSection && VALID_SECTIONS.includes(rawSection as NavSection)) {
      return { page: rawSection as NavSection };
    }
    return { page: "overview" };
  }

  if (rel.startsWith("/docs/")) {
    const slug = decodeURIComponent(rel.slice("/docs/".length)).replace(/\/+$/, "");
    if (slug) return { page: "doc", slug };
  }

  const sectionName = rel.slice(1) as NavSection;
  if (VALID_SECTIONS.includes(sectionName) && sectionName !== "overview") {
    return { page: sectionName };
  }

  return { page: "not-found", pathname: rel };
}

export function routeToPath(route: AppRoute): string {
  const base = getBasePath();
  if (route.page === "overview") {
    return `${base}/`;
  }
  if (route.page === "doc") {
    return `${base}/docs/${encodeURIComponent(route.slug)}`;
  }
  if (route.page === "not-found") {
    return `${base}${route.pathname}`;
  }
  return `${base}/${route.page}`;
}

export function buildHref(route: AppRoute, state: RouteQueryState): string {
  const pathname = routeToPath(route);
  const params = new URLSearchParams();
  params.set("theme", state.theme);
  params.set("mode", state.mode);
  params.set("lang", state.locale);
  if (state.grid) {
    params.set("grid", "true");
  }
  const qs = params.toString();
  return qs ? `${pathname}?${qs}` : pathname;
}
