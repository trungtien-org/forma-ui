#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const regPath = path.resolve(process.cwd(), "apps/web/public/r/registry.json");
if (!fs.existsSync(regPath)) {
  console.error("Missing apps/web/public/r/registry.json — run npm run build:registry");
  process.exit(1);
}
const data = JSON.parse(fs.readFileSync(regPath, "utf8"));
console.log(`OK: ${data.name} registry contains ${data.items.length} items.`);
