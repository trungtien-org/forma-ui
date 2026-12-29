#!/usr/bin/env node
/**
 * Forma UI Registry, llms.txt & sitemap.xml Generator
 *
 * Scans packages/ui/src/components/*.tsx and packages/ui/src/blocks/*.tsx for @registry
 * JSDoc pragmas, rewrites all relative TS/TSX imports to standard shadcn aliases
 * (@/lib/forma/*, @/components/ui/forma/*), resolves all registryDependencies to full URLs,
 * infers all external npm dependencies, and emits shadcn-compatible JSON files plus
 * llms.txt & sitemap.xml into apps/web/public/.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");
const UI_SRC = path.join(ROOT, "packages", "ui", "src");
const PUBLIC_DIR = path.join(ROOT, "apps", "web", "public");
const REGISTRY_DIR = path.join(PUBLIC_DIR, "r");

const ROOT_PKG = JSON.parse(
  fs.readFileSync(path.join(ROOT, "package.json"), "utf8"),
);
const VERSION = ROOT_PKG.version || "2.3.0";

const ITEM_SCHEMA = "https://ui.shadcn.com/schema/registry-item.json";
const REGISTRY_SCHEMA = "https://ui.shadcn.com/schema/registry.json";

const DEFAULT_BASE_URL = (
  process.env.FORMA_REGISTRY_BASE_URL ||
  "https://trungtien-org.github.io/forma-ui"
).replace(/\/+$/, "");

const KNOWN_NPM_DEPS = new Map([
  ["@base-ui/react", "@base-ui/react"],
  ["class-variance-authority", "class-variance-authority"],
  ["clsx", "clsx"],
  ["tailwind-merge", "tailwind-merge"],
]);

function parseRegistryPragma(source) {
  const blockMatch = source.match(/\/\*\*[\s\S]*?@registry([\s\S]*?)\*\//);
  if (!blockMatch) return null;

  const body = blockMatch[1];
  const attrs = {};
  const attrRegex = /(\w+)\s*=\s*"([^"]*)"/g;
  let match;
  while ((match = attrRegex.exec(body)) !== null) {
    attrs[match[1]] = match[2].trim();
  }

  if (!attrs.name) return null;
  return attrs;
}

function splitCsv(value) {
  if (!value) return [];
  return value
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

function toRegistryType(rawType) {
  switch (rawType) {
    case "block":
      return "registry:block";
    case "style":
      return "registry:style";
    case "lib":
      return "registry:lib";
    case "ui":
    default:
      return "registry:ui";
  }
}

function readUiFile(relPath) {
  const fullPath = path.join(UI_SRC, relPath);
  return fs.readFileSync(fullPath, "utf8");
}

function countFormaIcons() {
  const source = readUiFile("icons/FormaIcon.tsx");
  const mapMatch = source.match(
    /export const FORMA_ICONS\s*=\s*\{([\s\S]*?)\}\s*as const;/,
  );
  if (!mapMatch) {
    throw new Error("Could not locate FORMA_ICONS map in icons/FormaIcon.tsx");
  }
  const entries = mapMatch[1].match(/^\s*[A-Za-z0-9_]+Icon\s*(?::|,)/gm);
  return entries ? entries.length : 0;
}

const FORMA_ICON_COUNT = countFormaIcons();

/**
 * Map any source file relative to packages/ui/src/ to its shadcn alias import specifier.
 */
function resolveToShadcnAlias(fromRelPath, specifier) {
  if (!specifier.startsWith(".")) return specifier;

  const fromDir = path.posix.dirname(fromRelPath.replace(/\\/g, "/"));
  const resolved = path.posix
    .normalize(path.posix.join(fromDir, specifier))
    .replace(/\.(ts|tsx)$/, "");

  if (resolved.startsWith("lib/")) {
    return `@/lib/forma/${resolved.slice("lib/".length)}`;
  }
  if (resolved === "provider/FormaProvider") {
    return "@/components/ui/forma/FormaProvider";
  }
  if (resolved === "icons" || resolved === "icons/index") {
    return "@/components/ui/forma/icons";
  }
  if (resolved.startsWith("icons/")) {
    return `@/components/ui/forma/${resolved}`;
  }
  if (resolved.startsWith("components/")) {
    return `@/components/ui/forma/${resolved.slice("components/".length)}`;
  }
  if (resolved.startsWith("blocks/")) {
    return `@/components/ui/forma/${resolved.slice("blocks/".length)}`;
  }
  if (resolved.startsWith("styles/")) {
    return `@/styles/forma/${resolved.slice("styles/".length)}`;
  }
  return specifier;
}

/**
 * Rewrite all relative ES import/export specifiers inside a TS/TSX file to shadcn @/ aliases.
 */
function rewriteTsImports(source, relPath) {
  return source.replace(
    /((?:from|import)\s+)(["'])(\.[^"']+)\2/g,
    (_full, prefix, quote, spec) => {
      const next = resolveToShadcnAlias(relPath, spec);
      return `${prefix}${quote}${next}${quote}`;
    },
  );
}

/**
 * Infer required npm packages from ES import statements in a source file.
 */
function inferNpmDependencies(source, declared = []) {
  const deps = new Set(declared);
  const importRe = /(?:from|import)\s+["']([^."'][^"']*)["']/g;
  let match;
  while ((match = importRe.exec(source)) !== null) {
    const spec = match[1];
    for (const [prefix, pkgName] of KNOWN_NPM_DEPS.entries()) {
      if (spec === prefix || spec.startsWith(`${prefix}/`)) {
        deps.add(pkgName);
      }
    }
  }
  return Array.from(deps).sort();
}

function toFullRegistryDepUrl(dep) {
  if (/^https?:\/\//i.test(dep)) return dep;
  const clean = dep.replace(/\.json$/i, "");
  return `${DEFAULT_BASE_URL}/r/${clean}.json`;
}

function inferRegistryDeps(source, relPath, declared) {
  const slugs = new Set(declared);
  const importRe = /(?:from|import)\s+["'](\.[^"']+)["']/g;
  const fromDir = path.posix.dirname(relPath.replace(/\\/g, "/"));
  let match;
  while ((match = importRe.exec(source)) !== null) {
    const spec = match[1];
    const resolved = path.posix
      .normalize(path.posix.join(fromDir, spec))
      .replace(/\.(ts|tsx)$/, "");

    if (resolved.startsWith("lib/") || resolved.startsWith("provider/")) {
      slugs.add("forma-provider");
    } else if (resolved === "icons" || resolved.startsWith("icons/")) {
      slugs.add("forma-icons");
    } else if (resolved.startsWith("components/")) {
      const name = resolved.slice("components/".length).split("/")[0];
      if (name && name !== "index") slugs.add(name);
    } else if (resolved.startsWith("blocks/")) {
      const name = resolved.slice("blocks/".length).split("/")[0];
      if (name && name !== "index") slugs.add(name);
    }
  }

  // Never depend on self
  const ownName = path.posix.basename(relPath).replace(/\.(ts|tsx)$/, "");
  slugs.delete(ownName);

  return Array.from(slugs).sort().map(toFullRegistryDepUrl);
}

function collectBaseItems() {
  const themeNames = ["swiss", "bauhaus", "brutal", "tui", "poster"];
  const styleFiles = [
    "styles/tokens.css",
    ...themeNames.map((t) => `styles/themes/${t}.css`),
    "styles/index.css",
  ].map((relPath) => ({
    path: `styles/forma/${relPath.slice("styles/".length)}`,
    type: "registry:file",
    target: `src/styles/forma/${relPath.slice("styles/".length)}`,
    content: readUiFile(relPath),
  }));

  const providerRelFiles = [
    { rel: "lib/types.ts", outPath: "lib/forma/types.ts", type: "registry:lib" },
    { rel: "lib/cn.ts", outPath: "lib/forma/cn.ts", type: "registry:lib" },
    { rel: "lib/sound.ts", outPath: "lib/forma/sound.ts", type: "registry:lib" },
    {
      rel: "provider/FormaProvider.tsx",
      outPath: "ui/forma/FormaProvider.tsx",
      type: "registry:ui",
    },
  ];

  const providerFiles = providerRelFiles.map(({ rel, outPath, type }) => ({
    path: outPath,
    type,
    content: rewriteTsImports(readUiFile(rel), rel),
  }));

  const iconRelFiles = [
    {
      rel: "icons/FormaIcon.tsx",
      outPath: "ui/forma/icons/FormaIcon.tsx",
      type: "registry:ui",
    },
    {
      rel: "icons/index.ts",
      outPath: "ui/forma/icons/index.ts",
      type: "registry:ui",
    },
  ];

  const iconFiles = iconRelFiles.map(({ rel, outPath, type }) => ({
    path: outPath,
    type,
    content: rewriteTsImports(readUiFile(rel), rel),
  }));

  return [
    {
      $schema: ITEM_SCHEMA,
      name: "forma-styles",
      type: "registry:style",
      title: "Forma Styles & 5 Graphic Movements",
      description:
        "Core --forma-* CSS tokens, Swiss 12-column exposed grid overlay, density modifiers, focus-visible rings, OS reduced-motion support, and all 5 graphic movements (swiss, bauhaus, brutal, tui, poster) in Light & Dark modes.",
      dependencies: [],
      registryDependencies: [],
      files: styleFiles,
    },
    {
      $schema: ITEM_SCHEMA,
      name: "forma-provider",
      type: "registry:ui",
      title: "FormaProvider & Mechanical Acoustics",
      description:
        "Context provider managing theme, mode, density, 12-column Swiss grid overlay, OS prefers-reduced-motion sync, scoped stages (target='self'), and SSR-safe Web Audio split-flap/TUI acoustics.",
      dependencies: ["clsx", "tailwind-merge"],
      registryDependencies: [toFullRegistryDepUrl("forma-styles")],
      files: providerFiles,
    },
    {
      $schema: ITEM_SCHEMA,
      name: "forma-icons",
      type: "registry:ui",
      title: `Forma Geometric Icons (${FORMA_ICON_COUNT} × 24x24)`,
      description: `${FORMA_ICON_COUNT} custom geometric Swiss SVG icons with FORMA_ICONS map, FORMA_ICON_NAMES array, and category metadata.`,
      dependencies: [],
      registryDependencies: [],
      files: iconFiles,
    },
  ];
}

function scanDirectoryItems(subdir, defaultType) {
  const dir = path.join(UI_SRC, subdir);
  if (!fs.existsSync(dir)) return [];

  const entries = fs
    .readdirSync(dir)
    .filter(
      (file) =>
        file.endsWith(".tsx") &&
        !file.endsWith(".test.tsx") &&
        !file.endsWith(".spec.tsx") &&
        file !== "index.tsx",
    )
    .sort();

  const items = [];
  for (const file of entries) {
    const relPath = `${subdir}/${file}`;
    const fullPath = path.join(dir, file);
    const rawContent = fs.readFileSync(fullPath, "utf8");
    const pragma = parseRegistryPragma(rawContent);
    if (!pragma) {
      console.warn(`[build-registry] Skipping ${relPath}: missing @registry pragma`);
      continue;
    }

    const type = toRegistryType(pragma.type || defaultType);
    const dependencies = inferNpmDependencies(
      rawContent,
      splitCsv(pragma.dependencies),
    );
    const registryDependencies = inferRegistryDeps(
      rawContent,
      relPath,
      splitCsv(pragma.registryDependencies),
    );
    const rewrittenContent = rewriteTsImports(rawContent, relPath);

    items.push({
      $schema: ITEM_SCHEMA,
      name: pragma.name,
      type,
      title: pragma.title || pragma.name,
      description: pragma.description || "",
      dependencies,
      registryDependencies,
      files: [
        {
          path: `ui/forma/${file}`,
          type: "registry:ui",
          content: rewrittenContent,
        },
      ],
    });
  }

  return items;
}

function generateLlmsTxt(items) {
  const baseItems = items.filter((item) =>
    ["forma-styles", "forma-provider", "forma-icons"].includes(item.name),
  );
  const uiItems = items.filter(
    (item) =>
      item.type === "registry:ui" &&
      !["forma-provider", "forma-icons"].includes(item.name),
  );
  const blockItems = items.filter((item) => item.type === "registry:block");

  const formatList = (list) => {
    if (list.length === 0) return "- (none)";
    return list
      .map(
        (item) =>
          `- **${item.title}** (\`${item.name}\`): ${item.description} — Docs: \`${DEFAULT_BASE_URL}/docs/${item.name}\` · Registry: \`${DEFAULT_BASE_URL}/r/${item.name}.json\``,
      )
      .join("\n");
  };

  return `# Forma UI (v${VERSION})

> Swiss Graphic, Bauhaus, Neo-Brutal, High-Density TUI & Kinetic Poster component library for React 19 & Tailwind CSS v4. One unified non-pixel API switching across 5 iconic visual movements (\`swiss\`, \`bauhaus\`, \`brutal\`, \`tui\`, \`poster\`) × Light/Dark, featuring Solari/Vestaboard SplitFlapBoard, Hans Hilfiker 58.5s+1.5s SBB SwissRailwayClock, exposed 12-column SwissGridSystem, ${FORMA_ICON_COUNT} geometric SVG icons, and first-class English/Vietnamese grotesque typography.

## Installation

### Option 1 (Recommended — Works Immediately): shadcn Registry JSON
Every item (${items.length} total) ships with rewritten \`@/lib/forma/*\` and \`@/components/ui/forma/*\` imports and full-URL \`registryDependencies\`:
\`\`\`bash
npx shadcn@latest add ${DEFAULT_BASE_URL}/r/forma-provider.json
npx shadcn@latest add ${DEFAULT_BASE_URL}/r/button.json
npx shadcn@latest add ${DEFAULT_BASE_URL}/r/split-flap-board.json
\`\`\`

Import the generated stylesheet once in your app entry CSS:
\`\`\`css
@import "./styles/forma/index.css";
\`\`\`

### Option 2: Standalone Package & CLI via GitHub / Local Tarball
> **Note:** \`@trungtien-org/forma-ui\` and \`@trungtien-org/forma-ui-cli\` (v${VERSION}) are currently distributed via GitHub / local build and have **not** been published to npmjs.org yet. Do not run \`npm install forma-ui\` (that unscoped name belongs to an unrelated third-party package).

\`\`\`bash
git clone https://github.com/trungtien-org/forma-ui.git
cd forma-ui && npm install && npm run build

# Run standalone CLI / MCP server from any directory:
node packages/cli/dist/index.js list
node packages/cli/dist/index.js add forma-provider split-flap-board swiss-railway-clock
node packages/cli/dist/index.js skill list
node packages/cli/dist/index.js mcp
\`\`\`

## Movements & Attributes
- \`data-forma-theme\`: \`"swiss"\` | \`"bauhaus"\` | \`"brutal"\` | \`"tui"\` | \`"poster"\`
- \`data-forma-mode\`: \`"light"\` | \`"dark"\`
- \`data-forma-density\`: \`"compact"\` | \`"balanced"\` | \`"exhibition"\`
- \`data-forma-grid\`: \`"true"\` | \`"false"\`
- \`data-forma-reduced-motion\`: \`"true"\` | \`"false"\` (automatically synced with OS \`prefers-reduced-motion\`)

## Bilingual Typography Stack (EN / VI)
- Display: \`"Space Grotesk", "Be Vietnam Pro", sans-serif\`
- Body: \`"Be Vietnam Pro", "Inter", sans-serif\`
- Monospace / TUI: \`"IBM Plex Mono", "JetBrains Mono", monospace\`

## Foundation Registry Items (${baseItems.length})
${formatList(baseItems)}

## Base Components (${uiItems.length})
${formatList(uiItems)}

## Signature Graphic, Kinetic, TUI Blocks & Templates (${blockItems.length})
${formatList(blockItems)}

## Full Registry Index & Documentation
- Homepage: \`${DEFAULT_BASE_URL}/\`
- Releases: \`${DEFAULT_BASE_URL}/releases\`
- Registry JSON: \`${DEFAULT_BASE_URL}/r/registry.json\`
- LLMs guide: \`${DEFAULT_BASE_URL}/llms.txt\`
`;
}

function generateSitemapXml(items) {
  const staticRoutes = [
    "/",
    "/components",
    "/blocks",
    "/studios",
    "/templates",
    "/icons",
    "/skills",
    "/releases",
  ];
  const docRoutes = items.map((item) => `/docs/${item.name}`);
  const allUrls = [...staticRoutes, ...docRoutes];
  const today = "2026-12-29";

  const entries = allUrls
    .map((route) => {
      const loc = `${DEFAULT_BASE_URL}${route === "/" ? "/" : route}`;
      const priority = route === "/" ? "1.0" : route.startsWith("/docs/") ? "0.7" : "0.8";
      return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${priority}</priority>\n  </url>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
}

function main() {
  const baseItems = collectBaseItems();
  const componentItems = scanDirectoryItems("components", "ui");
  const blockItems = scanDirectoryItems("blocks", "block");
  const allItems = [...baseItems, ...componentItems, ...blockItems];

  fs.rmSync(REGISTRY_DIR, { recursive: true, force: true });
  fs.mkdirSync(REGISTRY_DIR, { recursive: true });

  for (const item of allItems) {
    const outPath = path.join(REGISTRY_DIR, `${item.name}.json`);
    fs.writeFileSync(outPath, `${JSON.stringify(item, null, 2)}\n`, "utf8");
  }

  const registryIndex = {
    $schema: REGISTRY_SCHEMA,
    name: "forma-ui",
    version: VERSION,
    homepage: DEFAULT_BASE_URL,
    items: allItems.map(({ $schema: _s, files, ...meta }) => ({
      ...meta,
      files: files.map(({ path: filePath, type, target }) => ({
        path: filePath,
        type,
        ...(target ? { target } : {}),
      })),
    })),
  };

  fs.writeFileSync(
    path.join(REGISTRY_DIR, "registry.json"),
    `${JSON.stringify(registryIndex, null, 2)}\n`,
    "utf8",
  );

  fs.writeFileSync(
    path.join(PUBLIC_DIR, "llms.txt"),
    generateLlmsTxt(allItems),
    "utf8",
  );

  fs.writeFileSync(
    path.join(PUBLIC_DIR, "sitemap.xml"),
    generateSitemapXml(allItems),
    "utf8",
  );

  console.log(
    `[build-registry] v${VERSION}: Generated ${allItems.length} registry items (${baseItems.length} base, ${componentItems.length} ui, ${blockItems.length} blocks), registry.json, llms.txt, and sitemap.xml`,
  );
}

main();
