#!/usr/bin/env node
/**
 * Bundle standalone registry, llms.txt, and modular skills into packages/cli/dist/assets/
 * so @trungtien-org/forma-ui-cli works 100% independently outside the monorepo (e.g. from /tmp).
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");

const CLI_ASSETS_DIR = path.join(ROOT, "packages", "cli", "dist", "assets");
const REGISTRY_SRC = path.join(ROOT, "apps", "web", "public", "r");
const LLMS_SRC = path.join(ROOT, "apps", "web", "public", "llms.txt");
const SKILLS_SRC = path.join(ROOT, "skills");

function copyRecursive(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  let count = 0;
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      count += copyRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
      count++;
    }
  }
  return count;
}

function main() {
  if (!fs.existsSync(path.join(REGISTRY_SRC, "registry.json"))) {
    throw new Error(
      `[bundle-cli-assets] Missing ${REGISTRY_SRC}/registry.json — run npm run build:registry first.`,
    );
  }
  if (!fs.existsSync(path.join(SKILLS_SRC, "catalog.json"))) {
    throw new Error(`[bundle-cli-assets] Missing ${SKILLS_SRC}/catalog.json.`);
  }

  fs.rmSync(CLI_ASSETS_DIR, { recursive: true, force: true });
  fs.mkdirSync(CLI_ASSETS_DIR, { recursive: true });

  const regFiles = copyRecursive(REGISTRY_SRC, path.join(CLI_ASSETS_DIR, "r"));
  const skillFiles = copyRecursive(SKILLS_SRC, path.join(CLI_ASSETS_DIR, "skills"));
  if (fs.existsSync(LLMS_SRC)) {
    fs.copyFileSync(LLMS_SRC, path.join(CLI_ASSETS_DIR, "llms.txt"));
  }

  console.log(
    `[bundle-cli-assets] Bundled ${regFiles} registry files, ${skillFiles} skill files, and llms.txt into packages/cli/dist/assets/`,
  );
}

main();
