import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export type SkillKind = "executable" | "playbook";

export interface ModularSkillEntry {
  name: string;
  slug: string;
  title: string;
  titleVi: string;
  summary: string;
  summaryVi: string;
  category: string;
  kind: SkillKind;
  featured: boolean;
  updated: string;
  path: string;
  script: string | null;
  scriptCommand: string | null;
  installCommand: string;
  tags: string[];
}

export interface SkillCatalog {
  version: string;
  updated: string;
  repo: string;
  total: number;
  counts: { executable: number; playbook: number };
  categories: Array<{ id: string; label: string; labelVi: string }>;
  skills: ModularSkillEntry[];
}

export interface SkillCommandOptions {
  cwd: string;
  action?: string;
  skillArgs?: string[];
  claude: boolean;
  overwrite: boolean;
  print: boolean;
}

function getModuleDir(): string {
  try {
    return path.dirname(fileURLToPath(import.meta.url));
  } catch {
    return process.cwd();
  }
}

export function findSkillsRootDir(cwd: string = process.cwd()): string | null {
  const roots = [cwd, getModuleDir()];
  const visited = new Set<string>();

  for (const start of roots) {
    let current = path.resolve(start);
    for (let depth = 0; depth < 8; depth++) {
      if (visited.has(current)) break;
      visited.add(current);

      const candidate = path.join(current, "skills");
      if (fs.existsSync(path.join(candidate, "catalog.json"))) {
        return candidate;
      }

      const parent = path.dirname(current);
      if (parent === current) break;
      current = parent;
    }
  }
  return null;
}

export function findLocalRegistryDir(cwd: string = process.cwd()): string | null {
  const roots = [cwd, getModuleDir()];
  const visited = new Set<string>();

  for (const start of roots) {
    let current = path.resolve(start);
    for (let depth = 0; depth < 8; depth++) {
      if (visited.has(current)) break;
      visited.add(current);

      const candidate = path.join(current, "apps", "web", "public", "r");
      if (fs.existsSync(path.join(candidate, "registry.json"))) {
        return candidate;
      }

      const parent = path.dirname(current);
      if (parent === current) break;
      current = parent;
    }
  }
  return null;
}

export function normalizeSkillName(raw: string): string {
  const clean = raw.trim().toLowerCase().replace(/^\/+|\/+$/g, "");
  if (!clean) return "";
  if (clean === "forma-ui") return "forma-ui";
  return clean.startsWith("forma-") ? clean : `forma-${clean}`;
}

export function loadSkillCatalog(cwd: string = process.cwd()): {
  catalog: SkillCatalog;
  skillsRoot: string | null;
} {
  const skillsRoot = findSkillsRootDir(cwd);
  if (skillsRoot) {
    const raw = fs.readFileSync(path.join(skillsRoot, "catalog.json"), "utf8");
    return { catalog: JSON.parse(raw) as SkillCatalog, skillsRoot };
  }

  return {
    skillsRoot: null,
    catalog: {
      version: "1.0.0",
      updated: "2026-12-28",
      repo: "trungtien-org/forma-ui",
      total: 0,
      counts: { executable: 0, playbook: 0 },
      categories: [],
      skills: [],
    },
  };
}

export function loadModularSkill(
  nameOrSlug: string,
  cwd: string = process.cwd(),
): { entry: ModularSkillEntry; content: string } | null {
  const { catalog, skillsRoot } = loadSkillCatalog(cwd);
  if (!skillsRoot) return null;
  const normalized = normalizeSkillName(nameOrSlug);

  const entry = catalog.skills.find(
    (s) => s.name === normalized || s.slug === nameOrSlug.trim().toLowerCase(),
  );
  if (!entry) return null;

  const fullPath = path.resolve(skillsRoot, "..", entry.path);
  if (!fs.existsSync(fullPath)) return null;
  return {
    entry,
    content: fs.readFileSync(fullPath, "utf8"),
  };
}

function copyDirRecursive(src: string, dest: string, overwrite: boolean): number {
  fs.mkdirSync(dest, { recursive: true });
  let count = 0;
  for (const item of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, item.name);
    const destPath = path.join(dest, item.name);
    if (item.isDirectory()) {
      count += copyDirRecursive(srcPath, destPath, overwrite);
    } else if (overwrite || !fs.existsSync(destPath)) {
      fs.copyFileSync(srcPath, destPath);
      count++;
    }
  }
  return count;
}

export async function handleSkillCommand(opts: SkillCommandOptions): Promise<void> {
  const action = (opts.action || "list").toLowerCase();
  const { catalog, skillsRoot } = loadSkillCatalog(opts.cwd);

  if (action === "list") {
    console.log(`\nForma UI Modular AI Skills (${catalog.total} total)\n`);
    for (const s of catalog.skills) {
      console.log(`  ${s.name.padEnd(28)} [${s.kind.padEnd(10)}]  ${s.title}`);
    }
    console.log(`\nInstall: npx @forma-ui/cli skill add <slug> [--claude]\n`);
    return;
  }

  if (action === "show" || opts.print) {
    const target = opts.skillArgs?.[0] || "forma-swiss-grid";
    const loaded = loadModularSkill(target, opts.cwd);
    if (!loaded) {
      console.error(`[forma-ui] Skill not found: ${target}`);
      process.exitCode = 1;
      return;
    }
    console.log(loaded.content);
    return;
  }

  if (action === "add" || action === "install") {
    if (!skillsRoot) {
      console.error("[forma-ui] Could not locate local skills/ catalog.");
      process.exitCode = 1;
      return;
    }
    const requested =
      opts.skillArgs && opts.skillArgs.length > 0
        ? opts.skillArgs
        : catalog.skills.map((s) => s.name);
    const baseTarget = opts.claude
      ? path.join(opts.cwd, ".claude", "skills")
      : path.join(opts.cwd, ".agents", "skills");

    let installed = 0;
    for (const raw of requested) {
      const normalized = normalizeSkillName(raw);
      const srcDir = path.join(skillsRoot, normalized);
      if (!fs.existsSync(srcDir)) {
        console.warn(`[forma-ui] Skipping unknown skill: ${raw}`);
        continue;
      }
      const destDir = path.join(baseTarget, normalized);
      copyDirRecursive(srcDir, destDir, opts.overwrite);
      console.log(`  + installed ${normalized} -> ${path.relative(opts.cwd, destDir)}`);
      installed++;
    }
    console.log(`\nDone: installed ${installed} skill(s).`);
    return;
  }

  console.error(`[forma-ui] Unknown skill subcommand: ${action}`);
  process.exitCode = 1;
}
