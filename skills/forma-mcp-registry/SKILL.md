---
name: forma-mcp-registry
description: Author @registry pragmas, build shadcn-compatible /r/*.json + llms.txt, and connect @forma-ui/cli mcp.
---

# Forma Registry Authoring & MCP Integration

1. Add a top-of-file JSDoc `@registry` block (`name`, `type`, `title`, `description`, `dependencies`, `registryDependencies`) to every file in `packages/ui/src/components/` and `packages/ui/src/blocks/`.
2. Run `npm run build:registry` to regenerate `apps/web/public/r/registry.json`, `apps/web/public/r/<name>.json`, and `apps/web/public/llms.txt`.
3. Configure any MCP client with:
```json
{
  "mcpServers": {
    "forma-ui": { "command": "npx", "args": ["-y", "@forma-ui/cli", "mcp"] }
  }
}
```
