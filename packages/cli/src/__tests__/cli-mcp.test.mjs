import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { execFileSync, spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "../../../..");
const CLI_ENTRY = path.resolve(__dirname, "../../dist/index.js");
const REGISTRY_DIR = path.join(REPO_ROOT, "apps", "web", "public", "r");
const EXPECTED_BASE_URL = "https://trungtien-org.github.io/forma-ui/r/";

function runMcpRequests(requests, cwd = REPO_ROOT) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [CLI_ENTRY, "mcp"], {
      cwd,
      stdio: ["pipe", "pipe", "pipe"],
    });

    const responses = [];
    let buf = "";

    child.stdout.on("data", (chunk) => {
      buf += chunk.toString("utf8");
      const lines = buf.split("\n");
      buf = lines.pop() ?? "";
      for (const line of lines) {
        if (line.trim()) {
          responses.push(JSON.parse(line));
        }
      }
      if (responses.length >= requests.length) {
        child.kill();
        resolve(responses);
      }
    });

    let stderr = "";
    child.stderr.on("data", (chunk) => {
      stderr += chunk.toString("utf8");
    });

    child.on("close", (code) => {
      if (responses.length < requests.length) {
        reject(new Error(`MCP process exited early (code=${code}): ${stderr}`));
      }
    });

    child.on("error", reject);

    for (const req of requests) {
      child.stdin.write(`${JSON.stringify(req)}\n`);
    }
    child.stdin.end();
  });
}

test("forma-ui MCP server initializes v2.4.0, lists tools, and executes tools in repo", async () => {
  const responses = await runMcpRequests([
    { jsonrpc: "2.0", id: 1, method: "initialize", params: {} },
    { jsonrpc: "2.0", id: 2, method: "tools/list", params: {} },
    {
      jsonrpc: "2.0",
      id: 3,
      method: "tools/call",
      params: { name: "list_themes_and_tokens", arguments: {} },
    },
    {
      jsonrpc: "2.0",
      id: 4,
      method: "tools/call",
      params: {
        name: "generate_split_flap_spec",
        arguments: { message: "■ IC3 ZURICH\n● SE1 SAIGON", columns: 16, rows: 2 },
      },
    },
    {
      jsonrpc: "2.0",
      id: 5,
      method: "tools/call",
      params: { name: "list_skills", arguments: {} },
    },
  ]);

  assert.equal(responses[0].result.serverInfo.name, "forma-ui-mcp");
  assert.equal(responses[0].result.serverInfo.version, "2.4.0");
  assert.ok(responses[1].result.tools.length >= 8);

  const themesPayload = JSON.parse(responses[2].result.content[0].text);
  assert.equal(themesPayload.themes.length, 5);

  const flapPayload = JSON.parse(responses[3].result.content[0].text);
  assert.equal(flapPayload.columns, 16);
  assert.equal(flapPayload.rows, 2);
  assert.ok(flapPayload.jsx.includes("SplitFlapBoard"));

  const skillsPayload = JSON.parse(responses[4].result.content[0].text);
  assert.ok(skillsPayload.total >= 8);
});

test("CLI & MCP run 100% standalone outside monorepo (cwd=/tmp)", async () => {
  const listOut = execFileSync(process.execPath, [CLI_ENTRY, "list"], {
    cwd: "/tmp",
    encoding: "utf8",
  });
  assert.match(listOut, /Forma UI Registry v2\.4\.0 \(119 items\)/);
  assert.match(listOut, /template-tui-portfolio/);
  assert.match(listOut, /type-scale/);
  assert.match(listOut, /layout-ruler/);

  const skillOut = execFileSync(process.execPath, [CLI_ENTRY, "skill", "list"], {
    cwd: "/tmp",
    encoding: "utf8",
  });
  assert.match(skillOut, /8 total/);

  const responses = await runMcpRequests(
    [
      { jsonrpc: "2.0", id: 1, method: "initialize", params: {} },
      {
        jsonrpc: "2.0",
        id: 2,
        method: "tools/call",
        params: { name: "list_components", arguments: {} },
      },
      {
        jsonrpc: "2.0",
        id: 3,
        method: "tools/call",
        params: { name: "list_skills", arguments: {} },
      },
      {
        jsonrpc: "2.0",
        id: 4,
        method: "tools/call",
        params: {
          name: "get_component",
          arguments: { name: "template-tui-portfolio" },
        },
      },
    ],
    "/tmp",
  );

  const compPayload = JSON.parse(responses[1].result.content[0].text);
  assert.equal(compPayload.count, 119);

  const skillsPayload = JSON.parse(responses[2].result.content[0].text);
  assert.equal(skillsPayload.total, 8);

  const portfolioItem = JSON.parse(responses[3].result.content[0].text);
  assert.equal(portfolioItem.name, "template-tui-portfolio");
  assert.ok(Array.isArray(portfolioItem.files) && portfolioItem.files.length > 0);
});

test("Registry integrity: 0 relative TS/TSX imports, 100% full-URL registryDependencies, sitemap synced", () => {
  const index = JSON.parse(
    fs.readFileSync(path.join(REGISTRY_DIR, "registry.json"), "utf8"),
  );
  assert.equal(index.version, "2.4.0");
  assert.equal(index.items.length, 119);

  const itemNames = new Set(index.items.map((i) => i.name));
  const relativeImportRe = /(?:from|import)\s+["']\.\.?\//;

  for (const meta of index.items) {
    const filePath = path.join(REGISTRY_DIR, `${meta.name}.json`);
    assert.ok(fs.existsSync(filePath), `Missing item JSON: ${meta.name}.json`);
    const item = JSON.parse(fs.readFileSync(filePath, "utf8"));

    assert.ok(
      Array.isArray(item.files) && item.files.length > 0,
      `${meta.name} must contain files`,
    );

    for (const dep of item.registryDependencies ?? []) {
      assert.ok(
        dep.startsWith(EXPECTED_BASE_URL) && dep.endsWith(".json"),
        `${meta.name} has non-full-URL registryDependency: ${dep}`,
      );
      const depSlug = dep.slice(EXPECTED_BASE_URL.length, -".json".length);
      assert.ok(
        itemNames.has(depSlug),
        `${meta.name} depends on unknown registry item: ${depSlug}`,
      );
    }

    for (const file of item.files) {
      if (file.path.endsWith(".ts") || file.path.endsWith(".tsx")) {
        assert.equal(
          relativeImportRe.test(file.content),
          false,
          `${meta.name} (${file.path}) still contains a relative import`,
        );
      }
    }
  }

  const sitemap = fs.readFileSync(
    path.join(REPO_ROOT, "apps", "web", "public", "sitemap.xml"),
    "utf8",
  );
  assert.ok(sitemap.includes("/docs/split-flap-board"));
  assert.ok(sitemap.includes("/docs/template-tui-portfolio"));
  assert.ok(sitemap.includes("/releases"));
});
