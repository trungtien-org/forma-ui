#!/usr/bin/env node
/**
 * Static Route Pre-renderer for Forma UI Docs (GitHub Pages HTTP 200 without SPA fallback)
 *
 * Emits a dedicated static index.html for every valid public section route and every
 * /docs/<slug> page listed in apps/web/public/r/registry.json, with accurate per-route
 * <title>, <meta name="description">, <link rel="canonical">, and OpenGraph tags.
 *
 * Unknown routes are intentionally NOT emitted so static servers return a real HTTP 404.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");

const DIST_DIR = path.join(ROOT, "apps", "web", "dist");
const REGISTRY_PATH = path.join(ROOT, "apps", "web", "public", "r", "registry.json");
const CANONICAL_ORIGIN = "https://trungtien-org.github.io/forma-ui";

function escapeHtmlAttr(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeHtmlText(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function renderHtml(template, { title, description, canonicalUrl }) {
  const safeTitle = escapeHtmlText(title);
  const safeAttrTitle = escapeHtmlAttr(title);
  const safeDesc = escapeHtmlAttr(description);
  const safeUrl = escapeHtmlAttr(canonicalUrl);

  return template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${safeDesc}" />`,
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
      `<link rel="canonical" href="${safeUrl}" />`,
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:title" content="${safeAttrTitle}" />`,
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:description" content="${safeDesc}" />`,
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:url" content="${safeUrl}" />`,
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:title" content="${safeAttrTitle}" />`,
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:description" content="${safeDesc}" />`,
    );
}

function main() {
  const indexHtmlPath = path.join(DIST_DIR, "index.html");
  if (!fs.existsSync(indexHtmlPath)) {
    console.error(`[prerender-routes] Missing ${indexHtmlPath}. Run vite build first.`);
    process.exit(1);
  }
  if (!fs.existsSync(REGISTRY_PATH)) {
    console.error(`[prerender-routes] Missing ${REGISTRY_PATH}. Run npm run build:registry first.`);
    process.exit(1);
  }

  const template = fs.readFileSync(indexHtmlPath, "utf8");
  const registry = JSON.parse(fs.readFileSync(REGISTRY_PATH, "utf8"));
  const version = registry.version || "2.4.0";
  const totalItems = registry.items.length;

  const sections = [
    {
      path: "components",
      title: `Components — Forma UI v${version}`,
      description: `Interactive Type Specimen & Base UI component catalog for Forma UI v${version} (${totalItems} shadcn-ready registry items across 5 graphic movements).`,
    },
    {
      path: "blocks",
      title: `Blocks — Forma UI v${version}`,
      description: `Swiss, Bauhaus, Brutal, TUI & Kinetic Poster blocks and full-app templates in Forma UI v${version}.`,
    },
    {
      path: "studios",
      title: `Studios — Forma UI v${version}`,
      description: `Interactive Swiss Poster Composer, TypeScale, LayoutRuler, Split-Flap Studio, and SBB 58.5s clock lab.`,
    },
    {
      path: "templates",
      title: `Templates — Forma UI v${version}`,
      description: `4 interactive full-app blueprints (Agency Exhibition, Split-Flap Ops Board, Financial TUI, Terminal Developer Portfolio) built with Forma UI.`,
    },
    {
      path: "icons",
      title: `Icons — Forma UI v${version}`,
      description: `48 geometric 24×24 Swiss SVG vector icons exported from @trungtien-org/forma-ui/icons.`,
    },
    {
      path: "skills",
      title: `CLI & MCP — Forma UI v${version}`,
      description: `Install Forma UI items via shadcn Registry JSON, standalone CLI, stdio MCP server, and 8 modular forma-* AI skills.`,
    },
    {
      path: "releases",
      title: `Releases — Forma UI v${version}`,
      description: `Versioned release notes and changelog for Forma UI v${version}.`,
    },
  ];

  let emitted = 0;

  for (const sec of sections) {
    const outDir = path.join(DIST_DIR, sec.path);
    fs.mkdirSync(outDir, { recursive: true });
    const html = renderHtml(template, {
      title: sec.title,
      description: sec.description,
      canonicalUrl: `${CANONICAL_ORIGIN}/${sec.path}`,
    });
    fs.writeFileSync(path.join(outDir, "index.html"), html, "utf8");
    emitted += 1;
  }

  for (const item of registry.items) {
    const slug = item.name;
    const itemTitle = item.title || slug;
    const itemDesc =
      item.description ||
      `${itemTitle} component documentation and live 5-movement interactive playground in Forma UI v${version}.`;
    const outDir = path.join(DIST_DIR, "docs", slug);
    fs.mkdirSync(outDir, { recursive: true });
    const html = renderHtml(template, {
      title: `${itemTitle} — Forma UI v${version}`,
      description: itemDesc,
      canonicalUrl: `${CANONICAL_ORIGIN}/docs/${encodeURIComponent(slug)}`,
    });
    fs.writeFileSync(path.join(outDir, "index.html"), html, "utf8");
    emitted += 1;
  }

  // Emit 404.html with accurate 404 metadata for static hosts serving 404 pages
  const notFoundHtml = renderHtml(template, {
    title: `404 Not Found — Forma UI v${version}`,
    description: "The requested Forma UI page could not be found.",
    canonicalUrl: `${CANONICAL_ORIGIN}/`,
  });
  fs.writeFileSync(path.join(DIST_DIR, "404.html"), notFoundHtml, "utf8");

  console.log(
    `[prerender-routes] Emitted ${emitted} static route HTML files (${sections.length} sections + ${registry.items.length} /docs/:slug) + 404.html into apps/web/dist.`,
  );
}

main();
