# Forma UI

**Swiss Graphic, Bauhaus, Neo-Brutal, High-Density TUI & Kinetic Poster component library for React 19 & Tailwind CSS v4.**

[![Live Showcase](https://img.shields.io/badge/Live_Showcase-GitHub_Pages-e1251b?style=flat-square)](https://trungtien-org.github.io/forma-ui/)
[![Registry JSON](https://img.shields.io/badge/Registry-104_Items_Live-111111?style=flat-square)](https://trungtien-org.github.io/forma-ui/r/registry.json)
[![Icons](https://img.shields.io/badge/Geometric_Icons-48_SVG-1d4ed8?style=flat-square)](https://trungtien-org.github.io/forma-ui/?section=icons)
[![License: MIT](https://img.shields.io/badge/License-MIT-0e7c47?style=flat-square)](./LICENSE)

> **One unified non-pixel React API transforming instantaneously across 5 iconic visual movements** (`swiss`, `bauhaus`, `brutal`, `tui`, `poster`) × **Light / Dark** modes — engineered with mathematical grid precision, authentic Solari/Vestaboard split-flap mechanics, Hans Hilfiker's 58.5s+1.5s SBB station clock physics, zero-asset Web Audio acoustics, and first-class English / Vietnamese grotesque typography.

---

## Live Showcase Previews

### 01 · Swiss International Style (Light) — Exposed 12-Col Grid & Live Split-Flap
![Forma UI Swiss Light Showcase](./docs/screenshots/hero-swiss-light.png)

### 02 · Neo-Brutalism (Light) — Hard Offset Shadows, 3px Ink Borders & Physical Press
![Forma UI Neo-Brutal Showcase](./docs/screenshots/hero-brutal-light.png)

### 03 · Bauhaus Dessau — Live Split-Flap Departure & Status Studio
![Forma UI Bauhaus Split-Flap Studio](./docs/screenshots/studio-bauhaus.png)

### 04 · High-Density TUI (Dark) — Authentic SBB 58.5s+1.5s Clock & Full-App Templates
![Forma UI TUI Dark Template](./docs/screenshots/template-tui-dark.png)

---

## Five Graphic Movements (`data-forma-theme`)

| # | Theme ID | Movement | Visual Signature |
|---|---|---|---|
| `01` | `swiss` | **Swiss International Style** (Zürich · 1957) | 12-column exposed hairline grid, `0px` corners, `1px` borders, Signal Red (`#E1251B`), archival paper |
| `02` | `bauhaus` | **Bauhaus Dessau** (Dessau · 1925) | Kandinsky Color-Shape Triad (`Yellow Triangle`, `Red Square`, `Blue Circle`), warm paper (`#F5EFE0`), `2px` ink frames |
| `03` | `brutal` | **Neo-Brutalism** (Digital · Contemporary) | Heavy `3px` ink strokes, zero-blur `5px 5px 0` hard offset shadows, electric accents, tactile physical press |
| `04` | `tui` | **High-Density TUI** (Bloomberg / Lazygit) | Monospace-first (`IBM Plex Mono`), embedded titles `┌─[ PANEL ]─┐`, keyboard hints `[⌘K]` `[J/K]`, telemetry density |
| `05` | `poster` | **Kinetic Exhibition Poster** (Kunsthalle) | Oversized display type, vermilion (`#FF4D00`) & cobalt (`#0038FF`), DIN $\sqrt{2}$ exhibition tension |

---

## Quick Start

### Option 1 · Standalone npm Package
```bash
npm install forma-ui
```

```tsx
import { FormaProvider, SplitFlapBoard, SwissRailwayClock, Button } from "forma-ui";
import "forma-ui/styles.css";

export function App() {
  return (
    <FormaProvider defaultTheme="swiss" defaultMode="light" defaultDensity="balanced">
      <SplitFlapBoard
        columns={18}
        rows={2}
        transition="wave"
        lines={["■ IC3  ZURICH 14:07", "● SE1  SAIGON 19:30"]}
      />
      <SwissRailwayClock station="ZÜRICH HB" />
      <Button variant="primary" shortcut="⌘K">Execute</Button>
    </FormaProvider>
  );
}
```

### Option 2 · Forma UI CLI & shadcn-Compatible Registry JSON
```bash
npx @forma-ui/cli init
npx @forma-ui/cli list
npx @forma-ui/cli add forma-provider split-flap-board swiss-railway-clock
npx @forma-ui/cli skill add swiss-grid split-flap-mechanics
```

Or install any of the **104 registry items** directly via shadcn CLI:
```bash
npx shadcn@latest add https://trungtien-org.github.io/forma-ui/r/forma-provider.json
```

### Option 3 · Built-in Stdio MCP Server (AI-Native)
Connect `@forma-ui/cli mcp` to Claude Code, Cursor, Antigravity, or Codex:
```json
{
  "mcpServers": {
    "forma-ui": {
      "command": "npx",
      "args": ["-y", "@forma-ui/cli", "mcp"]
    }
  }
}
```
Exposes 8 live tools: `list_components`, `search_components`, `get_component`, `list_themes_and_tokens`, `list_skills`, `get_skill`, `get_typography_guide`, and `generate_split_flap_spec`.

---

## What's Inside (v2.0 — 104 Registry Items, 100% Live Showcase)

- **3 Core Foundation Packages**: `forma-styles`, `forma-provider`, `forma-icons` (**48 Geometric Swiss SVG Icons**).
- **53 Accessible Base UI Components** (`@base-ui/react` + Tailwind CSS v4 + CVA): `ActionButton`, `HoldButton`, `Button`, `IconButton`, `ToggleGroup`, `Badge`, `Card`, `Input`, `InputGroup`, `Textarea`, `Label`, `FormField`, `OtpInput`, `SecretField`, `TagInput`, `FileDropzone`, `Select`, `Combobox`, `Calendar`, `DatePicker`, `Checkbox`, `Switch`, `RadioGroup`, `Slider`, `Tabs`, `Accordion`, `Collapsible`, `Carousel`, `Resizable`, `Dialog`, `AlertDialog`, `Sheet`, `Drawer`, `Popover`, `HoverCard`, `Tooltip`, `DropdownMenu`, `ContextMenu`, `Progress`, `Spinner`, `AnimatedNumber`, `Countdown`, `AnnouncementBar`, `Separator`, `Avatar`, `Alert`, `ToastStack`, `Breadcrumbs`, `Pagination`, `Skeleton`, `Kbd`, `CodeBlock`, `ScrollArea`.
- **15 Signature Graphic, Kinetic & TUI Blocks**: `SplitFlapBoard`, `SwissRailwayClock`, `SwissGridSystem`, `KineticHeadline`, `CommandPaletteTui`, `IndexTable`, `DataTickerBar`, `BauhausBadgeMatrix`, `TuiStatusBar`, `TuiPane`, `EditorialPosterCard`, `MetricSpecimen`, `ThemeSpecimenBar`, `SplitFlapStudio`, `SwissPosterComposer`.
- **30 App, Data, AI, Workspace & SaaS Blocks (v2.0)**:
  - *Data & Ops (8):* `DataTable`, `DataFlow` (90° Manhattan orthogonal SVG), `KanbanBoard`, `Timeline`, `UptimeHeatmap`, `SwissChart`, `StatBar`, `Leaderboard`.
  - *AI & Developer (6):* `AiAgentCard`, `ExecutionTrace`, `FullChat`, `PromptLibrary`, `InteractiveTerminal`, `NotificationCenter`.
  - *Workspace & Productivity (8):* `AppShell`, `ControlCenter`, `FocusTimer`, `ProjectChecklist`, `ExportPanel`, `PalettePicker`, `AudioDeck`, `Questionnaire`.
  - *SaaS, Marketing & Delight (8):* `PricingTable`, `AuthCard`, `MarketingShowcase`, `Kinetic404`, `WeatherGridCard`, `FolderDeck`, `FloatingDock`, `WindowFrame`.
- **3 Interactive Full-App Templates**: `TemplateAgencyPortfolio`, `TemplateOpsSplitFlap`, `TemplateFinancialTui`.
- **8 Modular AI Skills** (`skills/forma-*` + `skills/catalog.json`) & **Stdio MCP Server** (`@forma-ui/cli mcp`).
- **Automated 100% Live Coverage Guard**: `scripts/verify-showcase-coverage.mjs` enforces that every single item in `registry.json` has a live interactive preview on the web showcase.
- **Research & Design Manifesto**: [docs/research-and-manifesto.md](./docs/research-and-manifesto.md).

---

## Development

```bash
npm install
npm run dev              # Launch bilingual EN/VI showcase on http://localhost:5174
npm run typecheck        # Strict TypeScript across packages/ui, packages/cli, apps/web
npm test                 # Vitest (UI) + Node test runner (CLI & MCP stdio)
npm run build            # Build packages/ui, packages/cli, registry JSON, and apps/web
npm run build:registry   # Regenerate apps/web/public/r/*.json & llms.txt
```

## License

MIT © 2026 `trungtien-org`
