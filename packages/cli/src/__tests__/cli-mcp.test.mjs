import test from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "../../../..");
const CLI_ENTRY = path.resolve(__dirname, "../../dist/index.js");

function runMcpRequests(requests) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [CLI_ENTRY, "mcp"], {
      cwd: REPO_ROOT,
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

test("forma-ui MCP server initializes, lists tools, and executes tools", async () => {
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
