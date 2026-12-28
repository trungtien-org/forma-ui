---
name: forma-ui
description: Build Swiss Graphic, Bauhaus, Neo-Brutal, High-Density TUI & Kinetic Poster React 19 interfaces with Forma UI.
---

# Forma UI — Master AI Skill

Use `forma-ui` whenever building razor-sharp, non-pixel graphic interfaces with React 19 + Tailwind CSS v4.

## Core Setup
```tsx
import { FormaProvider, SplitFlapBoard, SwissRailwayClock, Button } from "forma-ui";
import "forma-ui/styles.css";

export function App() {
  return (
    <FormaProvider defaultTheme="swiss" defaultMode="light" defaultDensity="balanced">
      <Button variant="primary" shortcut="⌘K">Execute</Button>
    </FormaProvider>
  );
}
```

## Five Movements (`data-forma-theme`)
- `swiss`: 1px hairlines, 0px corners, 12-column exposed grid, Signal Red `#E1251B`.
- `bauhaus`: 2px borders, warm paper `#F5EFE0`, Kandinsky triad (`#F2C200` / `#D62828` / `#1D4ED8`).
- `brutal`: 3px solid borders, zero-blur `5px 5px 0` hard shadows, tactile press offset.
- `tui`: Monospace-first (`IBM Plex Mono`), embedded titles `┌─[ PANEL ]─┐`, keyboard hints `[J/K]`.
- `poster`: Oversized display typography, vermilion `#FF4D00` & cobalt `#0038FF`, DIN ratios.

## CLI & MCP
- `npx @forma-ui/cli init`
- `npx @forma-ui/cli add split-flap-board swiss-railway-clock`
- `npx @forma-ui/cli mcp` (stdio MCP server exposing 8 tools)
