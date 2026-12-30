# `@trungtien-org/forma-ui-cli` (`v2.4.0`)

Standalone CLI and built-in stdio MCP server for scaffolding Forma UI components, shadcn-compatible registry items, and 8 modular `forma-*` AI skills.

[![Live Showcase](https://img.shields.io/badge/Live_Showcase-GitHub_Pages-e1251b?style=flat-square)](https://trungtien-org.github.io/forma-ui/)
[![Registry](https://img.shields.io/badge/Registry-117_Items-111111?style=flat-square)](https://trungtien-org.github.io/forma-ui/r/registry.json)
[![MCP](https://img.shields.io/badge/MCP_Tools-8_Stdio-0e7c47?style=flat-square)](https://trungtien-org.github.io/forma-ui/skills)
[![License: MIT](https://img.shields.io/badge/License-MIT-0e7c47?style=flat-square)](./LICENSE)

> **Distribution Transparency:** `@trungtien-org/forma-ui-cli` (`v2.4.0`) is currently distributed via GitHub / local builds (not yet published on npmjs.org). For immediate zero-clone component installation into any React + Tailwind v4 project, use:
> ```bash
> npx shadcn@latest add https://trungtien-org.github.io/forma-ui/r/<slug>.json
> ```

## Standalone Bundled Assets
The CLI build bundles `dist/assets/r/*.json` (all 117 items + `registry.json`), `dist/assets/llms.txt`, and `dist/assets/skills/` directly inside the package and falls back to `https://trungtien-org.github.io/forma-ui/r/` — verified to run 100% independently from any working directory (including `/tmp`).

## Commands

```bash
git clone https://github.com/trungtien-org/forma-ui.git
cd forma-ui && npm install && npm run build

# Run standalone CLI from any directory:
node packages/cli/dist/index.js init
node packages/cli/dist/index.js list
node packages/cli/dist/index.js add forma-provider split-flap-board swiss-railway-clock
node packages/cli/dist/index.js skill list
node packages/cli/dist/index.js skill add swiss-grid split-flap-mechanics
node packages/cli/dist/index.js mcp
```

## Built-in Stdio MCP Server (`forma-ui-mcp`)

Configure Claude Code, Cursor, Codex, or Antigravity:

```json
{
  "mcpServers": {
    "forma-ui": {
      "command": "node",
      "args": ["/absolute/path/to/forma-ui/packages/cli/dist/index.js", "mcp"]
    }
  }
}
```

### Exposed MCP Tools (8)
| Tool | Purpose |
|---|---|
| `list_components` | List all 117 Forma UI registry items grouped by type |
| `search_components` | Fuzzy-search components, blocks, and templates by keyword |
| `get_component` | Fetch full JSON spec, source files, and dependencies for a slug |
| `list_themes_and_tokens` | Inspect all 5 movements (`swiss`, `bauhaus`, `brutal`, `tui`, `poster`) and `--forma-*` tokens |
| `list_skills` | List all 8 modular `forma-*` AI skills |
| `get_skill` | Read a skill's complete `SKILL.md` playbook |
| `get_typography_guide` | Read the Swiss 12-col grid & bilingual EN/VI grotesque typography guide |
| `generate_split_flap_spec` | Generate validated grid dimensions and lines for `SplitFlapBoard` |

See the root [README.md](../../README.md) and live documentation at https://trungtien-org.github.io/forma-ui/.
