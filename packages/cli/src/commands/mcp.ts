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
  version: "2.0.0",
};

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
  homepage?: string;
  items: RegistryIndexItem[];
}

const THEMES_AND_TOKENS_PAYLOAD = {
  themes: [
    {
      name: "swiss",
      movement: "International Typographic Style (Zürich / Basel)",
      geometry: "1px architectural hairlines, 0px corners, exposed 12-column grid, Signal Red accents",
      light: { bg: "#f6f5f2", surface: "#ffffff", fg: "#0e0e0e", border: "#111111", accent: "#e1251b" },
      dark: { bg: "#0b0b0c", surface: "#131315", fg: "#f4f3ef", border: "#f4f3ef", accent: "#ff3b30" },
    },
    {
      name: "bauhaus",
      movement: "Bauhaus Dessau Constructivism (1925)",
      geometry: "2px ink frames, warm paper canvas, Kandinsky primary triad (Yellow Triangle, Red Square, Blue Circle)",
      light: { bg: "#f5efe0", surface: "#fcf9f0", fg: "#141414", border: "#141414", accent: "#d62828", secondary: "#1d4ed8", tertiary: "#f2c200" },
      dark: { bg: "#11151d", surface: "#191f2b", fg: "#f7f2e4", border: "#f7f2e4", accent: "#ef4444", secondary: "#3b82f6", tertiary: "#facc15" },
    },
    {
      name: "brutal",
      movement: "Contemporary Neo-Brutalism (Gumroad / Figma Config)",
      geometry: "3px solid ink borders, zero-blur hard 5px offset shadows, tactile physical press",
      light: { bg: "#fffdf5", surface: "#ffffff", fg: "#000000", border: "#000000", accent: "#ffde00", secondary: "#ff3b9a", tertiary: "#00e5ff" },
      dark: { bg: "#0c0c0e", surface: "#16161a", fg: "#ffffff", border: "#ffffff", accent: "#ffde00", secondary: "#ff4da6", tertiary: "#00e5ff" },
    },
    {
      name: "tui",
      movement: "High-Density Terminal UI (Bloomberg / Lazygit / Ratatui)",
      geometry: "Monospace-first, box-drawing embedded titles (┌─[ PANEL ]─┐), keyboard hints, telemetry density",
      light: { bg: "#edf1ec", surface: "#f8faf7", fg: "#0f1c14", border: "#2c4034", accent: "#b45309", secondary: "#047857" },
      dark: { bg: "#080b0e", surface: "#0e1318", fg: "#e2e8f0", border: "#334155", accent: "#f59e0b", secondary: "#10b981" },
    },
    {
      name: "poster",
      movement: "Kinetic Exhibition Poster (Kunsthalle / Modern Editorial)",
      geometry: "Oversized display typography, vermilion & cobalt exhibition accents, asymmetric editorial bands",
      light: { bg: "#fbfbf6", surface: "#ffffff", fg: "#09090b", border: "#09090b", accent: "#ff4d00", secondary: "#0038ff" },
      dark: { bg: "#08080a", surface: "#111114", fg: "#fafaf7", border: "#fafaf7", accent: "#ff5c1a", secondary: "#4d7bff" },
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

const TYPOGRAPHY_GUIDE = `# Forma UI — Swiss Grid & Bilingual EN/VI Typography Guide

1. **Grid Proportions (Josef Müller-Brockmann):**
   - 12-column mathematical grid with \`--forma-unit: 4px\` baseline rhythm.
   - DIN ISO 216 aspect ratio (\`1 : 1.414\`, $\\sqrt{2}$) for posters and exhibition cards.
   - Tabular figures (\`.forma-tabular\`) mandatory for clocks, KPIs, and TUI tables.

2. **Bilingual English & Vietnamese Grotesque Pairing:**
   - **Display:** \`Space Grotesk\` + \`Be Vietnam Pro\` fallback — geometric precision at 32px–72px, line-height \`1.08–1.12\` to prevent clipping of stacked diacritics (\`Ế\`, \`Ộ\`, \`Ữ\`, \`Ẫ\`).
   - **Body:** \`Be Vietnam Pro\` — explicitly engineered Vietnamese neo-grotesque with adaptive diacritic spacing at 13px–16px.
   - **TUI / Technical Mono:** \`IBM Plex Mono\` + \`JetBrains Mono\` — crisp alignment in high-density tables without horizontal drift.

3. **Mechanical Motion Physics:**
   - **SBB Clock:** 58.5-second sweep + 1.5-second top hold at 12:00 + synchronous minute impulse jump.
   - **Split-Flap:** Hinged top/bottom 3D flip drum with \`classic | wave | cascade\` timing and optional Web Audio \`flapClack\`.
`;

function loadRegistryIndex(cwd: string): RegistryIndex {
  const regDir = findLocalRegistryDir(cwd);
  if (regDir) {
    const raw = fs.readFileSync(path.join(regDir, "registry.json"), "utf8");
    return JSON.parse(raw) as RegistryIndex;
  }
  return {
    name: "forma-ui",
    homepage: "https://trungtien-org.github.io/forma-ui",
    items: [
      {
        name: "forma-styles",
        type: "registry:style",
        title: "Forma Styles & 5 Graphic Movements",
        description: "Core --forma-* CSS tokens and 5 movements in Light/Dark.",
      },
      {
        name: "forma-provider",
        type: "registry:ui",
        title: "FormaProvider & Mechanical Acoustics",
        description: "Theme/mode/grid/density/sound context provider.",
      },
      {
        name: "forma-icons",
        type: "registry:ui",
        title: "Forma Geometric Icons (48 × 24x24)",
        description: "48 custom geometric Swiss SVG icons.",
      },
    ],
  };
}

function loadRegistryItem(name: string, cwd: string): unknown | null {
  const regDir = findLocalRegistryDir(cwd);
  if (!regDir) return null;
  const filePath = path.join(regDir, `${name}.json`);
  if (!fs.existsSync(filePath)) return null;
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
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
    description: "List all Forma UI registry items (base styles, 32 UI components, 15 signature blocks, 3 templates).",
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
    description: "Search Forma UI components and signature blocks by keyword (e.g. split-flap, clock, tui, swiss, dialog).",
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
    description: "Retrieve full registry JSON and source code for a Forma UI component or block.",
    inputSchema: {
      type: "object",
      properties: {
        name: { type: "string", description: "Registry item name (e.g. split-flap-board, button)." },
      },
      required: ["name"],
    },
  },
  {
    name: "list_themes_and_tokens",
    description: "Return Forma UI's 5 graphic movements (swiss, bauhaus, brutal, tui, poster), Light/Dark palettes, HTML attributes, and EN/VI font stack.",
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
        name: { type: "string", description: "Skill name or slug (e.g. forma-swiss-grid or swiss-grid)." },
      },
      required: ["name"],
    },
  },
  {
    name: "get_typography_guide",
    description: "Return Forma UI's Swiss grid ratio, SBB/Split-Flap motion, and bilingual EN/VI grotesque typography guide.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "generate_split_flap_spec",
    description: "Generate a formatted SplitFlapBoard row/column matrix and ready-to-paste JSX snippet.",
    inputSchema: {
      type: "object",
      properties: {
        message: { type: "string", description: "Newline-separated lines (supports ■ ▲ ● ◆ color chips)." },
        columns: { type: "number", description: "Columns per row (8-32, default 22)." },
        rows: { type: "number", description: "Number of rows (1-8, default 5)." },
        transition: { type: "string", enum: ["wave", "classic", "cascade"] },
      },
      required: ["message"],
    },
  },
];

function handleToolCall(
  name: string,
  args: Record<string, unknown>,
  cwd: string,
): { content: Array<{ type: "text"; text: string }>; isError?: boolean } {
  if (name === "list_components") {
    const index = loadRegistryIndex(cwd);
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
    const index = loadRegistryIndex(cwd);
    const hits = index.items.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        (item.title?.toLowerCase().includes(q) ?? false) ||
        (item.description?.toLowerCase().includes(q) ?? false),
    );
    return {
      content: [{ type: "text", text: JSON.stringify({ query: q, count: hits.length, items: hits }, null, 2) }],
    };
  }

  if (name === "get_component") {
    const itemName = String(args.name || "");
    const payload = loadRegistryItem(itemName, cwd);
    if (!payload) {
      return {
        isError: true,
        content: [{ type: "text", text: `Component not found in local registry: ${itemName}` }],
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

  const dispatch = (msg: JsonRpcRequest) => {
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
      const result = handleToolCall(toolName, toolArgs, cwd);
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
          dispatch(JSON.parse(body) as JsonRpcRequest);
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
          dispatch(JSON.parse(line) as JsonRpcRequest);
        } catch {
          // Ignore malformed line
        }
      }
    }
  });
}
