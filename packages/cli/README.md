# @trungtien-org/forma-ui-cli

Standalone CLI and built-in stdio MCP server for scaffolding Forma UI components, shadcn-compatible registry items, and modular AI skills (`v2.2.0`).

> **Distribution Note:** `@trungtien-org/forma-ui-cli` is currently distributed via GitHub / local build (not yet published on npmjs.org). For immediate zero-clone installation of components, use:
> `npx shadcn@latest add https://trungtien-org.github.io/forma-ui/r/<slug>.json`

## Standalone Assets
This package bundles `dist/assets/r/*.json`, `dist/assets/llms.txt`, and `dist/assets/skills/` directly inside the CLI distribution and automatically falls back to `https://trungtien-org.github.io/forma-ui/r/` when run outside the monorepo.

## Commands

```bash
# Run from a cloned build or packed tarball:
node packages/cli/dist/index.js init
node packages/cli/dist/index.js list
node packages/cli/dist/index.js add forma-provider split-flap-board swiss-railway-clock
node packages/cli/dist/index.js skill list
node packages/cli/dist/index.js skill add swiss-grid split-flap-mechanics
node packages/cli/dist/index.js mcp
```

## MCP Tools (Stdio)
- `list_components`
- `search_components`
- `get_component`
- `list_themes_and_tokens`
- `list_skills`
- `get_skill`
- `get_typography_guide`
- `generate_split_flap_spec`

See the root [README.md](../../README.md) and live documentation at https://trungtien-org.github.io/forma-ui/.
