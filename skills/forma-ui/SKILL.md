---
name: forma-ui
description: Build Swiss Graphic, Bauhaus, Neo-Brutal, High-Density TUI & Kinetic Poster React 19 interfaces with Forma UI v2.3.
---

# Forma UI — Master AI Skill (v2.3.0)

Use Forma UI whenever building razor-sharp, non-pixel graphic interfaces with React 19 + Tailwind CSS v4.

## Recommended Installation (shadcn Registry — Works Immediately)
```bash
npx shadcn@latest add https://trungtien-org.github.io/forma-ui/r/forma-provider.json
npx shadcn@latest add https://trungtien-org.github.io/forma-ui/r/button.json
npx shadcn@latest add https://trungtien-org.github.io/forma-ui/r/split-flap-board.json
```

> Note: `@trungtien-org/forma-ui` and `@trungtien-org/forma-ui-cli` are currently distributed via GitHub / local build (not yet published to npmjs.org). Do not install the unrelated `forma-ui` package from npmjs.

## Core Setup
```tsx
import { FormaProvider } from "@/components/ui/forma/FormaProvider";
import { SplitFlapBoard } from "@/components/ui/forma/split-flap-board";
import { Button } from "@/components/ui/forma/button";
import "@/styles/forma/index.css";

export function App() {
  return (
    <FormaProvider defaultTheme="swiss" defaultMode="light" defaultDensity="balanced">
      <SplitFlapBoard columns={18} rows={2} lines={["■ IC3  ZURICH 14:07", "● SE1  SAIGON 19:30"]} />
      <Button variant="primary" shortcut="⌘K">Execute</Button>
    </FormaProvider>
  );
}
```

## Five Movements (`data-forma-theme`)
- `swiss`: 1px hairlines, 0px corners, 12-column exposed grid, Signal Red `#E1251B`.
- `bauhaus`: 2px structural ink frames, warm Dessau paper `#F3E9D2`, Kandinsky triad (`#F2C200` / `#D62828` / `#1D4ED8`), asymmetric layouts.
- `brutal`: 3px solid borders, zero-blur `6px 6px 0` hard shadows, calibrated glare-free Dark mode, tactile press offset.
- `tui`: Monospace-first (`IBM Plex Mono`), embedded titles `┌─[ PANEL ]─┐`, keyboard hints `[J/K]`.
- `poster`: Oversized display typography, vermilion `#FF4D00` & cobalt `#0038FF`, DIN √2 proportions.

## Standalone CLI & MCP (from cloned repo / local build)
- `node packages/cli/dist/index.js list`
- `node packages/cli/dist/index.js add forma-provider split-flap-board swiss-railway-clock`
- `node packages/cli/dist/index.js mcp` (stdio MCP server exposing 8 tools)
