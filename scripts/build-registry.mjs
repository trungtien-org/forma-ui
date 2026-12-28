#!/usr/bin/env node
/**
 * Forma UI Registry & llms.txt Generator
 *
 * Scans packages/ui/src/components/*.tsx and packages/ui/src/blocks/*.tsx for @registry
 * JSDoc pragmas, combines them with core base items (forma-styles, forma-provider,
 * forma-icons), and emits shadcn-compatible JSON files plus llms.txt into apps/web/public/.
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

const ITEM_SCHEMA = "https://ui.shadcn.com/schema/registry-item.json";
const REGISTRY_SCHEMA = "https://ui.shadcn.com/schema/registry.json";

const DEFAULT_BASE_URL = (
  process.env.FORMA_REGISTRY_BASE_URL ||
  "https://trungtien-org.github.io/forma-ui"
).replace(/\/+$/, "");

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

function toFileType(relPath, fallback) {
  if (relPath.endsWith(".css")) return "registry:file";
  if (relPath.startsWith("lib/")) return "registry:lib";
  return fallback;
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

function collectBaseItems() {
  const themeNames = ["swiss", "bauhaus", "brutal", "tui", "poster"];
  const styleFiles = [
    "styles/tokens.css",
    ...themeNames.map((t) => `styles/themes/${t}.css`),
    "styles/index.css",
  ].map((relPath) => ({
    path: `forma-ui/${relPath}`,
    type: "registry:file",
    target: `src/${relPath}`,
    content: readUiFile(relPath),
  }));

  const providerFiles = [
    "lib/types.ts",
    "lib/cn.ts",
    "lib/sound.ts",
    "provider/FormaProvider.tsx",
  ].map((relPath) => ({
    path: `forma-ui/${relPath}`,
    type: toFileType(relPath, "registry:ui"),
    content: readUiFile(relPath),
  }));

  const iconFiles = ["icons/FormaIcon.tsx", "icons/index.ts"].map((relPath) => ({
    path: `forma-ui/${relPath}`,
    type: "registry:ui",
    content: readUiFile(relPath),
  }));

  return [
    {
      $schema: ITEM_SCHEMA,
      name: "forma-styles",
      type: "registry:style",
      title: "Forma Styles & 5 Graphic Movements",
      description:
        "Core --forma-* CSS tokens, Swiss 12-column exposed grid overlay, density modifiers, and all 5 graphic movements (swiss, bauhaus, brutal, tui, poster) in Light & Dark modes.",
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
        "Context provider managing theme, mode, density, 12-column Swiss grid overlay, reduced motion, scoped stages (target='self'), and SSR-safe Web Audio split-flap/TUI acoustics.",
      dependencies: ["clsx", "tailwind-merge"],
      registryDependencies: ["forma-styles"],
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

function inferRegistryDeps(content, declared) {
  const deps = new Set(declared);
  const importRe = /(?:from|import)\s+["'](\.[^"']+)["']/g;
  let match;
  while ((match = importRe.exec(content)) !== null) {
    const spec = match[1];
    if (spec.startsWith("../lib/") || spec.startsWith("../provider/")) {
      deps.add("forma-provider");
    } else if (spec.startsWith("../icons")) {
      deps.add("forma-icons");
    } else if (spec.startsWith("../components/")) {
      const target = spec.slice("../components/".length).split("/")[0];
      if (target && target !== "index") {
        deps.add(target.replace(/\.(ts|tsx)$/, ""));
      }
    } else if (spec.startsWith("./")) {
      const target = spec.slice(2).split("/")[0].replace(/\.(ts|tsx)$/, "");
      if (target && target !== "index") {
        deps.add(target);
      }
    }
  }
  return Array.from(deps);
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
    const fullPath = path.join(dir, file);
    const content = fs.readFileSync(fullPath, "utf8");
    const pragma = parseRegistryPragma(content);
    if (!pragma) {
      console.warn(`[build-registry] Skipping ${subdir}/${file}: missing @registry pragma`);
      continue;
    }

    const type = toRegistryType(pragma.type || defaultType);
    const registryDependencies = inferRegistryDeps(
      content,
      splitCsv(pragma.registryDependencies),
    );
    items.push({
      $schema: ITEM_SCHEMA,
      name: pragma.name,
      type,
      title: pragma.title || pragma.name,
      description: pragma.description || "",
      dependencies: splitCsv(pragma.dependencies),
      registryDependencies,
      files: [
        {
          path: `forma-ui/${subdir}/${file}`,
          type,
          content,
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
          `- **${item.title}** (\`${item.name}\`): ${item.description} — Registry: \`${DEFAULT_BASE_URL}/r/${item.name}.json\``,
      )
      .join("\n");
  };

  return `# Forma UI

> Swiss Graphic, Bauhaus, Neo-Brutal, High-Density TUI & Kinetic Poster component library for React 19 & Tailwind CSS v4. One unified non-pixel API switching across 5 iconic visual movements (\`swiss\`, \`bauhaus\`, \`brutal\`, \`tui\`, \`poster\`) × Light/Dark, featuring Solari/Vestaboard SplitFlapBoard, Hans Hilfiker 58.5s+1.5s SBB SwissRailwayClock, exposed 12-column SwissGridSystem, ${FORMA_ICON_COUNT} geometric SVG icons, and first-class English/Vietnamese grotesque typography.

## Installation

### Option 1: Standalone npm package
\`\`\`bash
npm install forma-ui
\`\`\`

\`\`\`tsx
import { FormaProvider, SplitFlapBoard, SwissRailwayClock, Button } from "forma-ui";
import "forma-ui/styles.css";

export function App() {
  return (
    <FormaProvider defaultTheme="swiss" defaultMode="light">
      <SplitFlapBoard lines={["■ IC3  ZURICH  14:07", "● SE1  SAIGON  19:30"]} />
    </FormaProvider>
  );
}
\`\`\`

### Option 2: Forma UI CLI & stdio MCP Server
\`\`\`bash
npx @forma-ui/cli init
npx @forma-ui/cli add forma-provider split-flap-board swiss-railway-clock
npx @forma-ui/cli skill list
npx @forma-ui/cli mcp
\`\`\`

### Option 3: shadcn-compatible Registry JSON
\`\`\`bash
npx shadcn@latest add ${DEFAULT_BASE_URL}/r/forma-provider.json
\`\`\`

## Movements & Attributes
- \`data-forma-theme\`: \`"swiss"\` | \`"bauhaus"\` | \`"brutal"\` | \`"tui"\` | \`"poster"\`
- \`data-forma-mode\`: \`"light"\` | \`"dark"\`
- \`data-forma-density\`: \`"compact"\` | \`"balanced"\` | \`"exhibition"\`
- \`data-forma-grid\`: \`"true"\` | \`"false"\`

## Bilingual Typography Stack (EN / VI)
- Display: \`"Space Grotesk", "Be Vietnam Pro", sans-serif\`
- Body: \`"Be Vietnam Pro", "Inter", sans-serif\`
- Monospace / TUI: \`"IBM Plex Mono", "JetBrains Mono", monospace\`

## Foundation Registry Items
${formatList(baseItems)}

## Base Components (${uiItems.length})
${formatList(uiItems)}

## Signature Graphic, Kinetic & TUI Blocks (${blockItems.length})
${formatList(blockItems)}

## Full Registry Index
- Registry JSON: \`${DEFAULT_BASE_URL}/r/registry.json\`
- LLMs guide: \`${DEFAULT_BASE_URL}/llms.txt\`
`;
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

  console.log(
    `[build-registry] Generated ${allItems.length} registry items (${baseItems.length} base, ${componentItems.length} ui, ${blockItems.length} blocks), registry.json, and llms.txt`,
  );
}

main();
