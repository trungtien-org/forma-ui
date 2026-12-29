# Forma UI (`v2.2.0`)

**Swiss Graphic, Bauhaus, Neo-Brutal, High-Density TUI & Kinetic Poster component library for React 19 & Tailwind CSS v4.**

[![Live Showcase](https://img.shields.io/badge/Live_Showcase-GitHub_Pages-e1251b?style=flat-square)](https://trungtien-org.github.io/forma-ui/)
[![Registry JSON](https://img.shields.io/badge/Registry-105_Items_Live-111111?style=flat-square)](https://trungtien-org.github.io/forma-ui/r/registry.json)
[![Icons](https://img.shields.io/badge/Geometric_Icons-48_SVG-1d4ed8?style=flat-square)](https://trungtien-org.github.io/forma-ui/icons)
[![Version](https://img.shields.io/badge/Version-v2.2.0-0e7c47?style=flat-square)](./CHANGELOG.md)
[![License: MIT](https://img.shields.io/badge/License-MIT-0e7c47?style=flat-square)](./LICENSE)

> **One unified non-pixel React API transforming instantaneously across 5 iconic visual movements** (`swiss`, `bauhaus`, `brutal`, `tui`, `poster`) × **Light / Dark** modes — engineered with mathematical grid precision, authentic Solari/Vestaboard split-flap mechanics, Hans Hilfiker's 58.5s+1.5s SBB station clock physics, zero-asset Web Audio acoustics, and first-class English / Vietnamese grotesque typography.

---

## Live Showcase Previews (`v2.2.0`)

### 01 · Swiss International Style (Light) — Exposed 12-Col Grid & Live Split-Flap
![Forma UI Swiss Light Showcase](./docs/screenshots/hero-swiss-light.png)

### 02 · Neo-Brutalism (Dark — Calibrated v2.2 Overhaul) — Glare-Free Obsidian, Warm Chalk Ink & Hard Shadows
![Forma UI Neo-Brutal Dark Showcase](./docs/screenshots/hero-brutal-dark.png)

### 03 · Bauhaus Dessau — Constructivist Asymmetric Hero & Kandinsky Primary Triad
![Forma UI Bauhaus Showcase](./docs/screenshots/hero-bauhaus-light.png)

### 04 · Terminal Developer Portfolio (`TemplateTuiPortfolio`) — Interactive TUI Shell & Project Inspector
![Forma UI TUI Portfolio Template](./docs/screenshots/template-tui-portfolio.png)

---

## Five Graphic Movements (`data-forma-theme`)

| # | Theme ID | Movement | Visual Signature (`v2.2.0`) |
|---|---|---|---|
| `01` | `swiss` | **Swiss International Style** (Zürich · 1957) | 12-column exposed hairline grid, `0px` corners, `1px` borders, Signal Red (`#E1251B`), archival paper `#F6F5F2` |
| `02` | `bauhaus` | **Bauhaus Dessau** (Dessau · 1925) | Asymmetric Constructivist hero layout, Kandinsky Triad (`Yellow Triangle`, `Red Square`, `Blue Circle`), warm Dessau paper `#F3E9D2`, `2px` ink frames |
| `03` | `brutal` | **Neo-Brutalism** (Digital · Contemporary) | Heavy `3px` ink strokes, zero-blur `6px 6px 0` hard offset shadows, calibrated glare-free Dark mode (`#141416` / `#D6D2C4` / `#E8CF24`), tactile press |
| `04` | `tui` | **High-Density TUI** (Bloomberg / Lazygit) | Monospace-first (`IBM Plex Mono`), embedded titles `┌─[ PANEL ]─┐`, keyboard hints `[⌘K]` `[J/K]`, phosphor split-flap chassis |
| `05` | `poster` | **Kinetic Exhibition Poster** (Kunsthalle) | Full-bleed exhibition hero band, oversized DIN $\sqrt{2}$ display type (Vietnamese diacritic-safe), vermilion (`#FF4D00`) & cobalt (`#0038FF`) |

---

## Quick Start

### Option 1 (Recommended — Works Immediately) · shadcn Registry JSON
All **105 registry items** ship with rewritten `@/lib/forma/*` and `@/components/ui/forma/*` imports, auto-inferred npm dependencies, and full-URL `registryDependencies`:

```bash
npx shadcn@latest add https://trungtien-org.github.io/forma-ui/r/forma-provider.json
npx shadcn@latest add https://trungtien-org.github.io/forma-ui/r/button.json
npx shadcn@latest add https://trungtien-org.github.io/forma-ui/r/split-flap-board.json
npx shadcn@latest add https://trungtien-org.github.io/forma-ui/r/template-tui-portfolio.json
```

Import the generated stylesheet once in your app CSS:
```css
@import "./styles/forma/index.css";
```

```tsx
import { FormaProvider } from "@/components/ui/forma/FormaProvider";
import { SplitFlapBoard } from "@/components/ui/forma/split-flap-board";
import { Button } from "@/components/ui/forma/button";

export function App() {
  return (
    <FormaProvider defaultTheme="swiss" defaultMode="light" defaultDensity="balanced">
      <SplitFlapBoard
        columns={18}
        rows={2}
        transition="wave"
        lines={["■ IC3  ZURICH 14:07", "● SE1  SAIGON 19:30"]}
      />
      <Button variant="primary" shortcut="⌘K">Execute</Button>
    </FormaProvider>
  );
}
```

### Option 2 · Standalone Packages, CLI & Stdio MCP Server (GitHub / Local Tarball)
> **Distribution Note:** `@trungtien-org/forma-ui` and `@trungtien-org/forma-ui-cli` (`v2.2.0`) are currently distributed via GitHub / local build and have **not** been published on npmjs.org yet. **Never** run unscoped `npm install forma-ui` — that name on npmjs belongs to an unrelated third-party package.

The CLI bundles `dist/assets/` (`r/*.json`, `skills/`, `llms.txt`) directly so it runs **100% independently from any working directory** (including `/tmp`):

```bash
git clone https://github.com/trungtien-org/forma-ui.git
cd forma-ui && npm install && npm run build

# Run standalone CLI & MCP from any directory:
node packages/cli/dist/index.js list
node packages/cli/dist/index.js add forma-provider split-flap-board swiss-railway-clock
node packages/cli/dist/index.js skill list
node packages/cli/dist/index.js skill add swiss-grid split-flap-mechanics
node packages/cli/dist/index.js mcp
```

Configure any MCP client (Claude Code, Cursor, Antigravity, Codex):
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
Exposes 8 live tools: `list_components`, `search_components`, `get_component`, `list_themes_and_tokens`, `list_skills`, `get_skill`, `get_typography_guide`, and `generate_split_flap_spec`.

---

## What's Inside (`v2.2.0` — 105 Registry Items, 100% Live Showcase + 105 `/docs/:slug` Pages)

- **3 Core Foundation Packages**: `forma-styles`, `forma-provider`, `forma-icons` (**48 Geometric Swiss SVG Icons**).
- **53 Accessible Base UI Components** (`@base-ui/react` + Tailwind CSS v4 + CVA): `ActionButton`, `HoldButton`, `Button`, `IconButton`, `ToggleGroup`, `Badge`, `Card`, `Input`, `InputGroup`, `Textarea`, `Label`, `FormField`, `OtpInput`, `SecretField`, `TagInput`, `FileDropzone`, `Select`, `Combobox`, `Calendar`, `DatePicker`, `Checkbox`, `Switch`, `RadioGroup`, `Slider`, `Tabs`, `Accordion`, `Collapsible`, `Carousel`, `Resizable`, `Dialog`, `AlertDialog`, `Sheet`, `Drawer`, `Popover`, `HoverCard`, `Tooltip`, `DropdownMenu`, `ContextMenu`, `Progress`, `Spinner`, `AnimatedNumber`, `Countdown`, `AnnouncementBar`, `Separator`, `Avatar`, `Alert`, `ToastStack`, `Breadcrumbs`, `Pagination`, `Skeleton`, `Kbd`, `CodeBlock`, `ScrollArea`.
- **15 Signature Graphic, Kinetic & TUI Blocks**: `SplitFlapBoard`, `SwissRailwayClock`, `SwissGridSystem`, `KineticHeadline`, `CommandPaletteTui`, `IndexTable`, `DataTickerBar`, `BauhausBadgeMatrix`, `TuiStatusBar`, `TuiPane`, `EditorialPosterCard`, `MetricSpecimen`, `ThemeSpecimenBar`, `SplitFlapStudio`, `SwissPosterComposer`.
- **30 App, Data, AI, Workspace & SaaS Blocks**:
  - *Data & Ops (8):* `DataTable`, `DataFlow` (90° Manhattan orthogonal SVG), `KanbanBoard`, `Timeline`, `UptimeHeatmap`, `SwissChart`, `StatBar`, `Leaderboard`.
  - *AI & Developer (6):* `AiAgentCard`, `ExecutionTrace`, `FullChat`, `PromptLibrary`, `InteractiveTerminal`, `NotificationCenter`.
  - *Workspace & Productivity (8):* `AppShell`, `ControlCenter`, `FocusTimer`, `ProjectChecklist`, `ExportPanel`, `PalettePicker`, `AudioDeck`, `Questionnaire`.
  - *SaaS, Marketing & Delight (8):* `PricingTable`, `AuthCard`, `MarketingShowcase`, `Kinetic404`, `WeatherGridCard`, `FolderDeck`, `FloatingDock`, `WindowFrame`.
- **4 Interactive Full-App Templates**: `TemplateAgencyPortfolio`, `TemplateOpsSplitFlap`, `TemplateFinancialTui`, and **`TemplateTuiPortfolio`** (interactive terminal developer portfolio).
- **8 Modular AI Skills** (`skills/forma-*` + `skills/catalog.json`) & **Stdio MCP Server** (`@trungtien-org/forma-ui-cli mcp`).
- **Release History**: [CHANGELOG.md](./CHANGELOG.md) & live [/releases](https://trungtien-org.github.io/forma-ui/releases).
- **Research & Design Manifesto**: [docs/research-and-manifesto.md](./docs/research-and-manifesto.md).

---

## Development

```bash
npm install
npm run dev              # Launch bilingual EN/VI showcase on http://localhost:5174
npm run typecheck        # Strict TypeScript across packages/ui, packages/cli, apps/web
npm test                 # Vitest (UI) + Node test runner (CLI/MCP out-of-repo + Registry integrity) + coverage guard
npm run build            # Build UI, regenerate registry/sitemap/llms.txt, build CLI+assets, build web
npm run build:registry   # Regenerate apps/web/public/r/*.json, llms.txt & sitemap.xml
```

## License

MIT © 2026 `trungtien-org`
