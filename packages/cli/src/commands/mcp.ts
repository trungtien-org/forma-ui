import fs from "node:fs";
import path from "node:path";
import {
  findLocalRegistryDir,
  loadModularSkill,
  loadSkillCatalog,
} from "./skill";

const MCP_PROTOCOL_VERSION = "2024-11-05";
const SERVER_INFO = {
  name: "forma-ui-mcp",
  version: "2.4.0",
};

const REMOTE_REGISTRY_URL = (
  process.env.FORMA_REGISTRY_URL || "https://trungtien-org.github.io/forma-ui/r"
).replace(/\/+$/, "");

type FramingMode = "ndjson" | "content-length";

interface JsonRpcRequest {
  jsonrpc: "2.0";
  id?: string | number | null;
  method: string;
  params?: Record<string, unknown>;
}

interface RegistryIndexItem {
  name: string;
  type: string;
  title?: string;
  description?: string;
}

interface RegistryIndex {
  name?: string;
  version?: string;
  homepage?: string;
  items: RegistryIndexItem[];
}

const THEMES_AND_TOKENS_PAYLOAD = {
  version: "2.4.0",
  themes: [
    {
      name: "swiss",
      movement: "International Typographic Style (Zürich / Basel)",
      geometry: "1px architectural hairlines, 0px corners, exposed 12-column grid, Signal Red accents",
      light: { bg: "#f6f5f2", surface: "#ffffff", fg: "#0e0e0e", border: "#111111", accent: "#e1251b" },
      dark: { bg: "#0b0b0c", surface: "#121214", fg: "#f4f3ef", border: "#f4f3ef", accent: "#e1251b" },
    },
    {
      name: "bauhaus",
      movement: "Bauhaus Dessau Constructivism (1925)",
      geometry: "2px structural ink frames, warm Dessau paper, asymmetric Mondrian blocks, Kandinsky primary triad (Yellow Triangle, Red Square, Blue Circle)",
      light: { bg: "#f3e9d2", surface: "#fbf5e6", fg: "#141210", border: "#141210", accent: "#d62828", secondary: "#1d4ed8", tertiary: "#f2c200" },
      dark: { bg: "#1a1713", surface: "#231f19", fg: "#f5ebd6", border: "#f5ebd6", accent: "#e63939", secondary: "#2563eb", tertiary: "#f2c200" },
    },
    {
      name: "brutal",
      movement: "Contemporary Neo-Brutalism (Gumroad / Figma Config)",
      geometry: "3px solid ink borders, zero-blur hard 6px offset shadows, calibrated glare-free Dark mode, tactile physical press",
      light: { bg: "#fffdf5", surface: "#ffffff", fg: "#000000", border: "#000000", accent: "#ffe500", secondary: "#ff5a36", tertiary: "#3b82f6" },
      dark: { bg: "#141416", surface: "#1c1c20", fg: "#f3f1ea", border: "#d6d2c4", accent: "#e8cf24", secondary: "#ff6b4a", tertiary: "#60a5fa" },
    },
    {
      name: "tui",
      movement: "High-Density Terminal UI (Bloomberg / Lazygit / Ratatui)",
      geometry: "Monospace-first, box-drawing embedded titles (┌─[ PANEL ]─┐), keyboard hints, telemetry density",
      light: { bg: "#dce6df", surface: "#e8f0ea", fg: "#071d12", border: "#17412d", accent: "#065f46", secondary: "#b45309" },
      dark: { bg: "#0a0e14", surface: "#0e141c", fg: "#d7f5e5", border: "#2a4354", accent: "#22e584", secondary: "#ffb000" },
    },
    {
      name: "poster",
      movement: "Kinetic Exhibition Poster (Kunsthalle / Modern Editorial)",
      geometry: "Oversized display typography, vermilion & cobalt exhibition accents, asymmetric DIN √2 editorial bands",
      light: { bg: "#f8f7f2", surface: "#ffffff", fg: "#07070b", border: "#07070b", accent: "#ff4d00", secondary: "#0038ff" },
      dark: { bg: "#050714", surface: "#0b1026", fg: "#ffffff", border: "#3d63ff", accent: "#ff4d00", secondary: "#0038ff" },
    },
  ],
  attributes: {
    theme: "data-forma-theme",
    mode: "data-forma-mode",
    density: "data-forma-density",
    gridOverlay: "data-forma-grid",
    reducedMotion: "data-forma-reduced-motion",
  },
  fonts: {
    display: '"Space Grotesk", "Be Vietnam Pro", system-ui, sans-serif',
    body: '"Be Vietnam Pro", "Inter", system-ui, sans-serif',
    mono: '"IBM Plex Mono", "JetBrains Mono", ui-monospace, monospace',
  },
};

const TYPOGRAPHY_GUIDE = `# Forma UI (v2.4.0) — Swiss Grid & Bilingual EN/VI Typography Guide

1. **Grid Proportions (Josef Müller-Brockmann):**
   - 12-column mathematical grid with \`--forma-unit: 4px\` baseline rhythm.
   - DIN ISO 216 aspect ratio (\`1 : 1.414\`, √2) for posters and exhibition cards.
   - Tabular figures (\`.forma-tabular\`) mandatory for clocks, KPIs, and TUI tables.

2. **Bilingual English & Vietnamese Grotesque Pairing:**
   - **Display:** \`Space Grotesk\` + \`Be Vietnam Pro\` fallback — geometric precision at 32px–72px, line-height \`1.08–1.25\` to prevent clipping of stacked diacritics (\`Ế\`, \`Ộ\`, \`Ữ\`, \`Ẫ\`).
   - **Body:** \`Be Vietnam Pro\` — explicitly engineered Vietnamese neo-grotesque with adaptive diacritic spacing at 12px–16px (no sub-11px micro-text).
   - **TUI / Technical Mono:** \`IBM Plex Mono\` + \`JetBrains Mono\` — crisp alignment in high-density tables without horizontal drift.

3. **Mechanical Motion Physics & Reduced Motion:**
   - **SBB Clock:** 58.5-second sweep + 1.5-second top hold at 12:00 + synchronous minute impulse jump.
   - **Split-Flap:** Hinged top/bottom 3D flip drum with \`classic | wave | cascade\` timing and optional Web Audio \`flapClack\`.
   - **Accessibility:** Automatically syncs with OS \`prefers-reduced-motion: reduce\` and exposes high-contrast \`:focus-visible\` outlines across all 10 theme × mode combinations.
`;

async function loadRegistryIndex(cwd: string): Promise<RegistryIndex> {
  const regDir = findLocalRegistryDir(cwd);
  if (regDir) {
    const raw = fs.readFileSync(path.join(regDir, "registry.json"), "utf8");
    return JSON.parse(raw) as RegistryIndex;
  }

  try {
    const res = await fetch(`${REMOTE_REGISTRY_URL}/registry.json`);
    if (res.ok) {
      return (await res.json()) as RegistryIndex;
    }
  } catch {
    // offline fallback
  }

  return {
    name: "forma-ui",
    version: "2.4.0",
    homepage: "https://trungtien-org.github.io/forma-ui",
    items: [],
  };
}

async function loadRegistryItem(name: string, cwd: string): Promise<unknown | null> {
  const cleanName = name.replace(/\.json$/i, "");
  const regDir = findLocalRegistryDir(cwd);
  if (regDir) {
    const filePath = path.join(regDir, `${cleanName}.json`);
    if (fs.existsSync(filePath)) {
      return JSON.parse(fs.readFileSync(filePath, "utf8"));
    }
  }

  try {
    const res = await fetch(`${REMOTE_REGISTRY_URL}/${cleanName}.json`);
    if (res.ok) {
      return await res.json();
    }
  } catch {
    // offline fallback
  }

  return null;
}

function generateSplitFlapSpec(args: Record<string, unknown>) {
  const rawMessage = String(args.message || "FORMA UI\nSWISS GRID\nZURICH 14:07");
  const columns = Math.max(8, Math.min(32, Number(args.columns ?? 22)));
  const rows = Math.max(1, Math.min(8, Number(args.rows ?? 5)));
  const transition =
    args.transition === "classic" || args.transition === "cascade"
      ? args.transition
      : "wave";

  const lines = rawMessage
    .split(/\r?\n/)
    .slice(0, rows)
    .map((line) => line.toUpperCase().slice(0, columns).padEnd(columns, " "));
  while (lines.length < rows) {
    lines.push(" ".repeat(columns));
  }

  const jsx = `<SplitFlapBoard
  columns={${columns}}
  rows={${rows}}
  transition="${transition}"
  lines={${JSON.stringify(lines, null, 2)}}
/>`;

  return { columns, rows, transition, lines, jsx };
}

const MCP_TOOLS = [
  {
    name: "list_components",
    description:
      "List all Forma UI v2.3 registry items (3 core foundations, 53 Base UI components, 45 signature/app blocks, and 4 full-app templates).",
    inputSchema: {
      type: "object",
      properties: {
        type: {
          type: "string",
          enum: ["all", "ui", "block", "style"],
          description: "Optional filter by registry item type.",
        },
      },
    },
  },
  {
    name: "search_components",
    description:
      "Search Forma UI components, blocks, and templates by keyword (e.g. split-flap, clock, tui, portfolio, swiss, dialog).",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Search keyword." },
      },
      required: ["query"],
    },
  },
  {
    name: "get_component",
    description:
      "Retrieve full shadcn-compatible registry JSON and rewritten source code for a Forma UI component, block, or template.",
    inputSchema: {
      type: "object",
      properties: {
        name: {
          type: "string",
          description: "Registry item name (e.g. split-flap-board, button, template-tui-portfolio).",
        },
      },
      required: ["name"],
    },
  },
  {
    name: "list_themes_and_tokens",
    description:
      "Return Forma UI's 5 graphic movements (swiss, bauhaus, brutal, tui, poster), Light/Dark palettes, HTML attributes, and EN/VI font stack.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "list_skills",
    description: "List all modular Forma UI AI skills from skills/catalog.json.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "get_skill",
    description: "Read the SKILL.md content of a specific modular Forma UI skill.",
    inputSchema: {
      type: "object",
      properties: {
        name: {
          type: "string",
          description: "Skill name or slug (e.g. forma-swiss-grid or swiss-grid).",
        },
      },
      required: ["name"],
    },
  },
  {
    name: "get_typography_guide",
    description:
      "Return Forma UI's Swiss grid ratio, SBB/Split-Flap motion, and bilingual EN/VI grotesque typography guide.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "generate_split_flap_spec",
    description:
      "Generate a formatted SplitFlapBoard row/column matrix and ready-to-paste JSX snippet.",
    inputSchema: {
      type: "object",
      properties: {
        message: {
          type: "string",
          description: "Newline-separated lines (supports ■ ▲ ● ◆ color chips).",
        },
        columns: { type: "number", description: "Columns per row (8-32, default 22)." },
        rows: { type: "number", description: "Number of rows (1-8, default 5)." },
        transition: { type: "string", enum: ["wave", "classic", "cascade"] },
      },
      required: ["message"],
    },
  },
];

async function handleToolCall(
  name: string,
  args: Record<string, unknown>,
  cwd: string,
): Promise<{ content: Array<{ type: "text"; text: string }>; isError?: boolean }> {
  if (name === "list_components") {
    const index = await loadRegistryIndex(cwd);
    const filterType = String(args.type || "all");
    const items =
      filterType === "all"
        ? index.items
        : index.items.filter((i) => i.type === `registry:${filterType}`);
    return {
      content: [{ type: "text", text: JSON.stringify({ count: items.length, items }, null, 2) }],
    };
  }

  if (name === "search_components") {
    const q = String(args.query || "").toLowerCase();
    const index = await loadRegistryIndex(cwd);
    const hits = index.items.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        (item.title?.toLowerCase().includes(q) ?? false) ||
        (item.description?.toLowerCase().includes(q) ?? false),
    );
    return {
      content: [
        { type: "text", text: JSON.stringify({ query: q, count: hits.length, items: hits }, null, 2) },
      ],
    };
  }

  if (name === "get_component") {
    const itemName = String(args.name || "");
    const payload = await loadRegistryItem(itemName, cwd);
    if (!payload) {
      return {
        isError: true,
        content: [{ type: "text", text: `Component not found in registry: ${itemName}` }],
      };
    }
    return {
      content: [{ type: "text", text: JSON.stringify(payload, null, 2) }],
    };
  }

  if (name === "list_themes_and_tokens") {
    return {
      content: [{ type: "text", text: JSON.stringify(THEMES_AND_TOKENS_PAYLOAD, null, 2) }],
    };
  }

  if (name === "list_skills") {
    const { catalog } = loadSkillCatalog(cwd);
    return {
      content: [{ type: "text", text: JSON.stringify(catalog, null, 2) }],
    };
  }

  if (name === "get_skill") {
    const loaded = loadModularSkill(String(args.name || ""), cwd);
    if (!loaded) {
      return {
        isError: true,
        content: [{ type: "text", text: `Skill not found: ${String(args.name || "")}` }],
      };
    }
    return {
      content: [{ type: "text", text: loaded.content }],
    };
  }

  if (name === "get_typography_guide") {
    return {
      content: [{ type: "text", text: TYPOGRAPHY_GUIDE }],
    };
  }

  if (name === "generate_split_flap_spec") {
    const spec = generateSplitFlapSpec(args);
    return {
      content: [{ type: "text", text: JSON.stringify(spec, null, 2) }],
    };
  }

  return {
    isError: true,
    content: [{ type: "text", text: `Unknown tool: ${name}` }],
  };
}

function sendMessage(payload: Record<string, unknown>, mode: FramingMode): void {
  const json = JSON.stringify(payload);
  if (mode === "content-length") {
    const bytes = Buffer.byteLength(json, "utf8");
    process.stdout.write(`Content-Length: ${bytes}\r\n\r\n${json}`);
  } else {
    process.stdout.write(`${json}\n`);
  }
}

export async function runMcpServer(cwd: string = process.cwd()): Promise<void> {
  let buffer = Buffer.alloc(0);
  let framing: FramingMode = "ndjson";
  let queue: Promise<void> = Promise.resolve();

  const enqueue = (msg: JsonRpcRequest) => {
    queue = queue.then(() => dispatch(msg)).catch(() => {});
  };

  const dispatch = async (msg: JsonRpcRequest) => {
    if (msg.method === "notifications/initialized" || msg.id === undefined) {
      return;
    }

    if (msg.method === "initialize") {
      sendMessage(
        {
          jsonrpc: "2.0",
          id: msg.id,
          result: {
            protocolVersion: MCP_PROTOCOL_VERSION,
            capabilities: { tools: {} },
            serverInfo: SERVER_INFO,
          },
        },
        framing,
      );
      return;
    }

    if (msg.method === "tools/list") {
      sendMessage(
        {
          jsonrpc: "2.0",
          id: msg.id,
          result: { tools: MCP_TOOLS },
        },
        framing,
      );
      return;
    }

    if (msg.method === "tools/call") {
      const toolName = String(msg.params?.name || "");
      const toolArgs = (msg.params?.arguments ?? {}) as Record<string, unknown>;
      const result = await handleToolCall(toolName, toolArgs, cwd);
      sendMessage(
        {
          jsonrpc: "2.0",
          id: msg.id,
          result,
        },
        framing,
      );
      return;
    }

    sendMessage(
      {
        jsonrpc: "2.0",
        id: msg.id,
        error: { code: -32601, message: `Method not found: ${msg.method}` },
      },
      framing,
    );
  };

  process.stdin.on("data", (chunk: Buffer) => {
    buffer = Buffer.concat([buffer, chunk]);

    while (buffer.length > 0) {
      const text = buffer.toString("utf8");
      if (text.startsWith("Content-Length:")) {
        framing = "content-length";
        const headerEnd = buffer.indexOf("\r\n\r\n");
        if (headerEnd === -1) break;
        const header = buffer.subarray(0, headerEnd).toString("utf8");
        const match = header.match(/Content-Length:\s*(\d+)/i);
        if (!match) {
          buffer = Buffer.alloc(0);
          break;
        }
        const length = Number(match[1]);
        const total = headerEnd + 4 + length;
        if (buffer.length < total) break;
        const body = buffer.subarray(headerEnd + 4, total).toString("utf8");
        buffer = buffer.subarray(total);
        try {
          enqueue(JSON.parse(body) as JsonRpcRequest);
        } catch {
          // Ignore malformed frame
        }
      } else {
        const nl = buffer.indexOf("\n");
        if (nl === -1) break;
        const line = buffer.subarray(0, nl).toString("utf8").trim();
        buffer = buffer.subarray(nl + 1);
        if (!line) continue;
        try {
          enqueue(JSON.parse(line) as JsonRpcRequest);
        } catch {
          // Ignore malformed line
        }
      }
    }
  });
}
