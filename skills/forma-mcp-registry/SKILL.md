---
name: forma-mcp-registry
description: Author @registry pragmas, build shadcn-compatible /r/*.json + llms.txt, and connect @trungtien-org/forma-ui-cli mcp.
---

# Forma Registry Authoring & MCP Integration (v2.4.0)

1. Add a top-of-file JSDoc `@registry` block (`name`, `type`, `title`, `description`, `dependencies`, `registryDependencies`) to every file in `packages/ui/src/components/` and `packages/ui/src/blocks/`.
2. Run `npm run build:registry` to regenerate `apps/web/public/r/registry.json`, `apps/web/public/r/<name>.json` (with `@/lib/forma/*` and `@/components/ui/forma/*` aliases and full-URL `registryDependencies`), `apps/web/public/llms.txt`, and `apps/web/public/sitemap.xml`.
3. Run `npm run build --workspace=packages/cli` to bundle `dist/assets/` for standalone out-of-repo usage.
4. Configure any MCP client with your local checkout:
```json
{
  "mcpServers": {
    "forma-ui": {
      "command": "node",
      "args": ["/path/to/forma-ui/packages/cli/dist/index.js", "mcp"]
    }
  }
}
```
