import fs from "node:fs";
import path from "node:path";
import { runMcpServer } from "./commands/mcp";
import {
  findLocalRegistryDir,
  handleSkillCommand,
} from "./commands/skill";

export const CLI_VERSION = "2.3.0";
const DEFAULT_REGISTRY_URL = "https://trungtien-org.github.io/forma-ui/r";

interface RegistryFile {
  path: string;
  type: string;
  target?: string;
  content: string;
}

interface RegistryItemPayload {
  name: string;
  type: string;
  title?: string;
  description?: string;
  dependencies?: string[];
  registryDependencies?: string[];
  files?: RegistryFile[];
}

interface ParsedArgs {
  command: string;
  positionals: string[];
  registry: string;
  cwd: string;
  overwrite: boolean;
  dryRun: boolean;
  claude: boolean;
  print: boolean;
}

function parseArgs(argv: string[]): ParsedArgs {
  const positionals: string[] = [];
  let registry = process.env.FORMA_REGISTRY_URL || DEFAULT_REGISTRY_URL;
  let cwd = process.cwd();
  let overwrite = false;
  let dryRun = false;
  let claude = false;
  let print = false;

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if ((arg === "--registry" || arg === "-r") && argv[i + 1]) {
      registry = argv[++i];
    } else if (arg === "--cwd" && argv[i + 1]) {
      cwd = path.resolve(argv[++i]);
    } else if (arg === "--overwrite") {
      overwrite = true;
    } else if (arg === "--dry-run") {
      dryRun = true;
    } else if (arg === "--claude") {
      claude = true;
    } else if (arg === "--print") {
      print = true;
    } else if (!arg.startsWith("-")) {
      positionals.push(arg);
    }
  }

  const [command = "help", ...rest] = positionals;
  return {
    command,
    positionals: rest,
    registry: registry.replace(/\/+$/, ""),
    cwd,
    overwrite,
    dryRun,
    claude,
    print,
  };
}

function extractSlug(dep: string): string {
  const trimmed = dep.trim();
  if (/^https?:\/\//i.test(trimmed)) {
    const last = trimmed.split("/").pop() || trimmed;
    return last.replace(/\.json$/i, "");
  }
  return trimmed.replace(/\.json$/i, "");
}

function resolveTargetRelPath(file: RegistryFile): string {
  if (file.target) return file.target;
  if (file.path.startsWith("ui/")) {
    return path.join("src", "components", file.path);
  }
  if (file.path.startsWith("lib/")) {
    return path.join("src", file.path);
  }
  return path.join("src", file.path);
}

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} fetching ${url}`);
  }
  return (await res.json()) as T;
}

async function loadItem(nameOrUrl: string, args: ParsedArgs): Promise<RegistryItemPayload> {
  const slug = extractSlug(nameOrUrl);
  const localDir = findLocalRegistryDir(args.cwd);
  if (localDir) {
    const candidate = path.join(localDir, `${slug}.json`);
    if (fs.existsSync(candidate)) {
      return JSON.parse(fs.readFileSync(candidate, "utf8")) as RegistryItemPayload;
    }
  }
  const url = /^https?:\/\//i.test(nameOrUrl)
    ? nameOrUrl
    : `${args.registry}/${slug}.json`;
  return fetchJson<RegistryItemPayload>(url);
}

async function cmdInit(args: ParsedArgs): Promise<void> {
  const configPath = path.join(args.cwd, "components.json");
  const config = {
    $schema: "https://ui.shadcn.com/schema.json",
    style: "new-york",
    rsc: false,
    tsx: true,
    tailwind: {
      config: "",
      css: "src/index.css",
      baseColor: "neutral",
      cssVariables: true,
    },
    aliases: {
      components: "@/components",
      utils: "@/lib/forma/cn",
      ui: "@/components/ui",
      lib: "@/lib",
      hooks: "@/hooks",
    },
    registries: {
      "@forma-ui": `${args.registry}/{name}.json`,
    },
  };

  if (!args.dryRun) {
    fs.writeFileSync(configPath, `${JSON.stringify(config, null, 2)}\n`, "utf8");
  }
  console.log(`[forma-ui] Initialized ${configPath} with @forma-ui registry.`);
}

async function cmdList(args: ParsedArgs): Promise<void> {
  const localDir = findLocalRegistryDir(args.cwd);
  let items: Array<{ name: string; type: string; title?: string }> = [];

  if (localDir) {
    const raw = JSON.parse(
      fs.readFileSync(path.join(localDir, "registry.json"), "utf8"),
    ) as { items: Array<{ name: string; type: string; title?: string }> };
    items = raw.items;
  } else {
    const raw = await fetchJson<{ items: Array<{ name: string; type: string; title?: string }> }>(
      `${args.registry}/registry.json`,
    );
    items = raw.items;
  }

  console.log(`\nForma UI Registry v${CLI_VERSION} (${items.length} items)\n`);
  for (const item of items) {
    console.log(`  ${item.name.padEnd(28)} ${item.type.padEnd(16)} ${item.title ?? ""}`);
  }
  console.log("");
}

async function cmdAdd(args: ParsedArgs): Promise<void> {
  if (args.positionals.length === 0) {
    console.error("Usage: forma-ui add <component-name> [more...]");
    process.exitCode = 1;
    return;
  }

  const visited = new Set<string>();
  const queue = [...args.positionals];
  const npmDeps = new Set<string>();

  while (queue.length > 0) {
    const rawName = queue.shift()!;
    const slug = extractSlug(rawName);
    if (visited.has(slug)) continue;
    visited.add(slug);

    const item = await loadItem(rawName, args);
    for (const dep of item.dependencies ?? []) npmDeps.add(dep);
    for (const regDep of item.registryDependencies ?? []) {
      const depSlug = extractSlug(regDep);
      if (!visited.has(depSlug)) queue.push(regDep);
    }

    for (const file of item.files ?? []) {
      const relOut = resolveTargetRelPath(file);
      const outPath = path.join(args.cwd, relOut);
      if (args.dryRun) {
        console.log(`  [dry-run] write ${relOut}`);
        continue;
      }
      if (!args.overwrite && fs.existsSync(outPath)) {
        console.log(`  = exists ${relOut}`);
        continue;
      }
      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      fs.writeFileSync(outPath, file.content, "utf8");
      console.log(`  + wrote ${relOut}`);
    }
  }

  if (npmDeps.size > 0) {
    console.log(`\nInstall dependencies:\n  npm install ${Array.from(npmDeps).join(" ")}\n`);
  }
}

function printHelp(): void {
  console.log(`
FORMA UI CLI (@trungtien-org/forma-ui-cli v${CLI_VERSION})
Swiss Graphic, Bauhaus, Neo-Brutal, High-Density TUI & Kinetic Poster System

Commands:
  forma-ui init                     Initialize components.json with @forma-ui registry
  forma-ui list                     List all available registry components & signature blocks
  forma-ui add <name...>            Install registry items + dependencies into your project
  forma-ui skill [list|add|show]    Inspect or install modular AI skills (.agents/skills or --claude)
  forma-ui mcp                      Start built-in stdio MCP server for AI coding agents

Direct shadcn install (works immediately without installing this CLI):
  npx shadcn@latest add https://trungtien-org.github.io/forma-ui/r/<slug>.json
`);
}

async function main(): Promise<void> {
  const args = parseArgs(process.argv.slice(2));
  switch (args.command) {
    case "init":
      await cmdInit(args);
      break;
    case "list":
      await cmdList(args);
      break;
    case "add":
      await cmdAdd(args);
      break;
    case "skill":
      await handleSkillCommand({
        cwd: args.cwd,
        action: args.positionals[0],
        skillArgs: args.positionals.slice(1),
        claude: args.claude,
        overwrite: args.overwrite,
        print: args.print,
      });
      break;
    case "mcp":
      await runMcpServer(args.cwd);
      break;
    default:
      printHelp();
      break;
  }
}

void main();
