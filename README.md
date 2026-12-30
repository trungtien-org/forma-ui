<div align="center">

# FORMA UI

### Swiss Graphic · Bauhaus Dessau · Neo-Brutal · High-Density TUI · Kinetic Poster
**One unified non-pixel React 19 + Tailwind CSS v4 component library switching instantaneously across 5 iconic visual movements × Light/Dark.**

[![Version](https://img.shields.io/badge/Version-v2.4.0-e1251b?style=flat-square)](./CHANGELOG.md)
[![CI](https://github.com/trungtien-org/forma-ui/actions/workflows/ci.yml/badge.svg)](https://github.com/trungtien-org/forma-ui/actions/workflows/ci.yml)
[![Registry](https://img.shields.io/badge/shadcn_Registry-117_Items-111111?style=flat-square)](https://trungtien-org.github.io/forma-ui/r/registry.json)
[![Icons](https://img.shields.io/badge/Geometric_Icons-48_SVG-1d4ed8?style=flat-square)](https://trungtien-org.github.io/forma-ui/icons)
[![React 19](https://img.shields.io/badge/React-19-0e0e0e?style=flat-square&logo=react&logoColor=61dafb)](https://react.dev/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-06b6d4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-0e7c47?style=flat-square)](./LICENSE)

[**Live Showcase**](https://trungtien-org.github.io/forma-ui/) · [**Components (68)**](https://trungtien-org.github.io/forma-ui/components) · [**Blocks (49)**](https://trungtien-org.github.io/forma-ui/blocks) · [**Live Studios**](https://trungtien-org.github.io/forma-ui/studios) · [**Templates (4)**](https://trungtien-org.github.io/forma-ui/templates) · [**48 SVG Icons**](https://trungtien-org.github.io/forma-ui/icons) · [**Skills & MCP**](https://trungtien-org.github.io/forma-ui/skills) · [**Releases**](https://trungtien-org.github.io/forma-ui/releases) · [**`llms.txt`**](https://trungtien-org.github.io/forma-ui/llms.txt)

</div>

---

> **Why Forma UI?** Single-style Neo-Brutalist packs lock your codebase into thick black shadows with no escape hatch. **Forma UI** gives you **one accessible React API** that switches cleanly across **5 distinct graphic movements** — including a **one-click Neo-Brutal ↔ Swiss toggle**, a **calibrated glare-free Neo-Brutal Dark mode**, and an **exclusive Constructivist Bauhaus Dessau movement** — complete with Solari/Vestaboard split-flap mechanics, Hans Hilfiker's 58.5s+1.5s SBB railway clock physics, zero-asset Web Audio acoustics, exposed 12-column Swiss grids, and first-class English / Vietnamese grotesque typography.

---

## Live Showcase Previews (`v2.4.0`)

### 01 · Swiss International Style (Light) — Caliper Grid, CopyField & Departure Split-Flap (`117 Live`)
![Forma UI v2.4 Swiss International Light Hero with Departure Split-Flap](./docs/screenshots/hero-swiss-light.png)

### 02 · Five Movements Side-by-Side (`01–05`) & One-Click Neo-Brutal Toggle
![Forma UI v2.4 Five Graphic Movements Side-by-Side Mini-Posters](./docs/screenshots/five-movements-posters.png)

### 03 · Neo-Brutalism (Glare-Free Calibrated Dark) — Obsidian Surface, Warm Chalk Ink & Ochre-Acid
![Forma UI v2.4 Neo-Brutal Dark Showcase](./docs/screenshots/hero-brutal-dark.png)

### 04 · 12 New Graphic & Typographic Micro-Components (`v2.4.0`) — SegmentedControl, NumberStepper, StatusDot & IndexCallout
![Forma UI v2.4 Graphic & Typographic Micro-Components Grid](./docs/screenshots/micro-components-grid.png)

### 05 · `SteppedSparkline` on High-Density TUI Dark & `GridMeter` on Bauhaus Dessau
![Forma UI v2.4 SteppedSparkline on High-Density TUI Dark](./docs/screenshots/doc-sparkline-tui.png)

![Forma UI v2.4 GridMeter and NumberStepper on Bauhaus Dessau](./docs/screenshots/doc-meter-bauhaus.png)

### 06 · Terminal Developer Portfolio (`TemplateTuiPortfolio`) — Interactive TUI Shell & Project Inspector
![Forma UI v2.4 Terminal Developer Portfolio Template](./docs/screenshots/template-tui-portfolio.png)

---

## Five Graphic Movements × `<FormaProvider>`

Every component and block adapts both **surface tokens** and **structural page layout** automatically via `<FormaProvider>` (`data-forma-theme`, `data-forma-mode`, `data-forma-density`, `data-forma-grid`, `data-forma-reduced-motion`). Use `target="self"` to preview multiple movements simultaneously on the same page.

| # | `theme` | Movement | Era / Inspiration | Visual & Layout Signature | Hotkey |
|---|---|---|---|---|---|
| `01` | `"swiss"` | **Swiss International Style** | Zürich · 1957 (Müller-Brockmann) | Cold archival paper `#F6F5F2`, `0px` corners, `1px` hairlines, 12-col drafting grid, Signal Red `#E1251B`, zero drop shadows | `1` |
| `02` | `"bauhaus"` | **Bauhaus Dessau** *(Exclusive)* | Dessau · 1925 (Kandinsky · Bayer) | Warm Dessau paper `#F3E9D2`, asymmetric Constructivist hero layout, `2px` ink frames, Kandinsky Primary Triad (`■ Red · ▲ Yellow · ● Blue`) | `2` |
| `03` | `"brutal"` | **Neo-Brutalism** *(Toggleable)* | Digital Contemporary | Heavy `3px` ink strokes, zero-blur `6px 6px 0` hard offset shadows, tactile press translation, **glare-free Dark mode** (`#141416` / `#D6D2C4` / `#E8CF24`) | `3` |
| `04` | `"tui"` | **High-Density TUI** | Bloomberg · Lazygit · Ratatui | 100% `IBM Plex Mono`, box-drawing frames `┌─[ PANEL ]─┐`, `[BRACKET]` buttons, inverted-video hover, phosphor green `#22E584` & amber `#FFB000` | `4` |
| `05` | `"poster"` | **Kinetic Exhibition Poster** | Kunsthalle Basel | Full-bleed exhibition band, oversized DIN $\sqrt{2}$ uppercase display type (Vietnamese diacritic-safe), Vermilion `#FF4D00` & Cobalt `#0038FF` | `5` |

> **Provider Props (`<FormaProvider>`):** `defaultTheme` (`"swiss" | "bauhaus" | "brutal" | "tui" | "poster"`), `defaultMode` (`"light" | "dark"`), `defaultDensity` (`"compact" | "balanced" | "exhibition"`), `defaultGridOverlay` (`boolean`), `defaultSound` (`boolean`), `defaultReducedMotion` (`boolean`, auto-synced with OS `prefers-reduced-motion`), and `target` (`"root" | "self"`).

---

## Quick Start

### Option 1 (Recommended — Works Immediately) · shadcn Registry JSON

All **117 registry items** ship with rewritten `@/lib/forma/*` and `@/components/ui/forma/*` imports, auto-inferred npm dependencies (`@base-ui/react`, `class-variance-authority`, `clsx`, `tailwind-merge`), and full-URL `registryDependencies`:

```bash
# 1. Add core provider & all 5 graphic movement stylesheets
npx shadcn@latest add https://trungtien-org.github.io/forma-ui/r/forma-provider.json

# 2. Add any components, kinetic blocks, or full-app templates
npx shadcn@latest add https://trungtien-org.github.io/forma-ui/r/button.json
npx shadcn@latest add https://trungtien-org.github.io/forma-ui/r/kinetic-headline.json
npx shadcn@latest add https://trungtien-org.github.io/forma-ui/r/split-flap-board.json
npx shadcn@latest add https://trungtien-org.github.io/forma-ui/r/template-tui-portfolio.json
```

Import the generated stylesheet once in your app entry CSS (`src/index.css` or `app/globals.css`):

```css
@import "./styles/forma/index.css";
```

Use immediately in React 19:

```tsx
import { FormaProvider, useForma } from "@/components/ui/forma/FormaProvider";
import { KineticHeadline } from "@/components/ui/forma/kinetic-headline";
import { SplitFlapBoard } from "@/components/ui/forma/split-flap-board";
import { Button } from "@/components/ui/forma/button";

function DepartureHero() {
  const { theme, setTheme, toggleMode } = useForma();
  return (
    <main className="mx-auto max-w-5xl p-8 flex flex-col gap-6">
      <KineticHeadline
        text="Mathematical Precision & Kinetic Typography"
        effect="mechanical"
        indexTag="01 / SWISS"
        accentWordIndex={1}
      />
      <SplitFlapBoard
        columns={18}
        rows={2}
        variant="departure"
        transition="wave"
        rowAccents={["default", "accent"]}
        showSoundToggle
        header="ZÜRICH HB · LIVE DEPARTURES"
        lines={["■ IC3  ZURICH 14:07", "● SE1  SAIGON 19:30"]}
      />
      <div className="flex flex-wrap gap-3">
        <Button
          variant="primary"
          onClick={() => setTheme(theme === "brutal" ? "swiss" : "brutal")}
        >
          {theme === "brutal" ? "Turn Off Brutal → Swiss" : "Switch to Neo-Brutal"}
        </Button>
        <Button variant="secondary" onClick={() => setTheme("bauhaus")}>
          Try Exclusive Bauhaus
        </Button>
        <Button variant="outline" onClick={toggleMode}>
          Toggle Light / Dark
        </Button>
      </div>
    </main>
  );
}

export function App() {
  return (
    <FormaProvider defaultTheme="swiss" defaultMode="light" defaultDensity="balanced">
      <DepartureHero />
    </FormaProvider>
  );
}
```

### Option 2 · Scoped Packages & Local Build (GitHub / Tarball)

> **Distribution Transparency:** `@trungtien-org/forma-ui` and `@trungtien-org/forma-ui-cli` (`v2.4.0`) are currently distributed via GitHub and local builds/tarballs and have **not** been published on npmjs.org yet. **Never** run unscoped `npm install forma-ui` — that unscoped name on npmjs belongs to an unrelated third-party package.

```bash
git clone https://github.com/trungtien-org/forma-ui.git
cd forma-ui && npm install && npm run build
```

---

## Complete Catalog (117 Live Registry Items — Every Item Links to `/docs/:slug`)

Every item below has a dedicated interactive documentation page at `https://trungtien-org.github.io/forma-ui/docs/<slug>` and a standalone shadcn JSON manifest at `https://trungtien-org.github.io/forma-ui/r/<slug>.json`.

### 1. Core Foundation (3)
[`forma-styles`](https://trungtien-org.github.io/forma-ui/docs/forma-styles) · [`forma-provider`](https://trungtien-org.github.io/forma-ui/docs/forma-provider) · [`forma-icons`](https://trungtien-org.github.io/forma-ui/docs/forma-icons) *(48 Geometric 24×24 SVG Icons)*

### 2. Base UI — Actions, Layout & Surfaces (13)
[`button`](https://trungtien-org.github.io/forma-ui/docs/button) · [`action-button`](https://trungtien-org.github.io/forma-ui/docs/action-button) · [`hold-button`](https://trungtien-org.github.io/forma-ui/docs/hold-button) · [`icon-button`](https://trungtien-org.github.io/forma-ui/docs/icon-button) · [`toggle-group`](https://trungtien-org.github.io/forma-ui/docs/toggle-group) · [`badge`](https://trungtien-org.github.io/forma-ui/docs/badge) · [`card`](https://trungtien-org.github.io/forma-ui/docs/card) · [`separator`](https://trungtien-org.github.io/forma-ui/docs/separator) · [`avatar`](https://trungtien-org.github.io/forma-ui/docs/avatar) · [`avatar-group`](https://trungtien-org.github.io/forma-ui/docs/avatar-group) · [`empty-state`](https://trungtien-org.github.io/forma-ui/docs/empty-state) · [`kbd`](https://trungtien-org.github.io/forma-ui/docs/kbd) · [`code-block`](https://trungtien-org.github.io/forma-ui/docs/code-block)

### 3. Base UI — Forms, Inputs & Pickers (21)
[`input`](https://trungtien-org.github.io/forma-ui/docs/input) · [`input-group`](https://trungtien-org.github.io/forma-ui/docs/input-group) · [`textarea`](https://trungtien-org.github.io/forma-ui/docs/textarea) · [`label`](https://trungtien-org.github.io/forma-ui/docs/label) · [`form-field`](https://trungtien-org.github.io/forma-ui/docs/form-field) · [`otp-input`](https://trungtien-org.github.io/forma-ui/docs/otp-input) · [`secret-field`](https://trungtien-org.github.io/forma-ui/docs/secret-field) · [`copy-field`](https://trungtien-org.github.io/forma-ui/docs/copy-field) · [`inline-edit`](https://trungtien-org.github.io/forma-ui/docs/inline-edit) · [`number-stepper`](https://trungtien-org.github.io/forma-ui/docs/number-stepper) · [`rating`](https://trungtien-org.github.io/forma-ui/docs/rating) · [`tag-input`](https://trungtien-org.github.io/forma-ui/docs/tag-input) · [`file-dropzone`](https://trungtien-org.github.io/forma-ui/docs/file-dropzone) · [`select`](https://trungtien-org.github.io/forma-ui/docs/select) · [`combobox`](https://trungtien-org.github.io/forma-ui/docs/combobox) · [`calendar`](https://trungtien-org.github.io/forma-ui/docs/calendar) · [`date-picker`](https://trungtien-org.github.io/forma-ui/docs/date-picker) · [`checkbox`](https://trungtien-org.github.io/forma-ui/docs/checkbox) · [`switch`](https://trungtien-org.github.io/forma-ui/docs/switch) · [`radio-group`](https://trungtien-org.github.io/forma-ui/docs/radio-group) · [`slider`](https://trungtien-org.github.io/forma-ui/docs/slider)

### 4. Base UI — Disclosure, Navigation & Overlays (19)
[`tabs`](https://trungtien-org.github.io/forma-ui/docs/tabs) · [`segmented-control`](https://trungtien-org.github.io/forma-ui/docs/segmented-control) · [`accordion`](https://trungtien-org.github.io/forma-ui/docs/accordion) · [`collapsible`](https://trungtien-org.github.io/forma-ui/docs/collapsible) · [`carousel`](https://trungtien-org.github.io/forma-ui/docs/carousel) · [`resizable`](https://trungtien-org.github.io/forma-ui/docs/resizable) · [`split-pane`](https://trungtien-org.github.io/forma-ui/docs/split-pane) · [`scroll-area`](https://trungtien-org.github.io/forma-ui/docs/scroll-area) · [`breadcrumbs`](https://trungtien-org.github.io/forma-ui/docs/breadcrumbs) · [`pagination`](https://trungtien-org.github.io/forma-ui/docs/pagination) · [`dialog`](https://trungtien-org.github.io/forma-ui/docs/dialog) · [`alert-dialog`](https://trungtien-org.github.io/forma-ui/docs/alert-dialog) · [`sheet`](https://trungtien-org.github.io/forma-ui/docs/sheet) · [`drawer`](https://trungtien-org.github.io/forma-ui/docs/drawer) · [`popover`](https://trungtien-org.github.io/forma-ui/docs/popover) · [`hover-card`](https://trungtien-org.github.io/forma-ui/docs/hover-card) · [`tooltip`](https://trungtien-org.github.io/forma-ui/docs/tooltip) · [`dropdown-menu`](https://trungtien-org.github.io/forma-ui/docs/dropdown-menu) · [`context-menu`](https://trungtien-org.github.io/forma-ui/docs/context-menu)

### 5. Base UI — Feedback, Status & Telemetry (12)
[`alert`](https://trungtien-org.github.io/forma-ui/docs/alert) · [`callout`](https://trungtien-org.github.io/forma-ui/docs/callout) · [`status-dot`](https://trungtien-org.github.io/forma-ui/docs/status-dot) · [`meter`](https://trungtien-org.github.io/forma-ui/docs/meter) · [`sparkline`](https://trungtien-org.github.io/forma-ui/docs/sparkline) · [`announcement-bar`](https://trungtien-org.github.io/forma-ui/docs/announcement-bar) · [`toast`](https://trungtien-org.github.io/forma-ui/docs/toast) · [`progress`](https://trungtien-org.github.io/forma-ui/docs/progress) · [`spinner`](https://trungtien-org.github.io/forma-ui/docs/spinner) · [`skeleton`](https://trungtien-org.github.io/forma-ui/docs/skeleton) · [`animated-number`](https://trungtien-org.github.io/forma-ui/docs/animated-number) · [`countdown`](https://trungtien-org.github.io/forma-ui/docs/countdown)

### 6. Signature Graphic, Kinetic & TUI Blocks (15)
[`split-flap-board`](https://trungtien-org.github.io/forma-ui/docs/split-flap-board) · [`swiss-railway-clock`](https://trungtien-org.github.io/forma-ui/docs/swiss-railway-clock) · [`swiss-grid-system`](https://trungtien-org.github.io/forma-ui/docs/swiss-grid-system) · [`kinetic-headline`](https://trungtien-org.github.io/forma-ui/docs/kinetic-headline) · [`command-palette-tui`](https://trungtien-org.github.io/forma-ui/docs/command-palette-tui) · [`index-table`](https://trungtien-org.github.io/forma-ui/docs/index-table) · [`data-ticker-bar`](https://trungtien-org.github.io/forma-ui/docs/data-ticker-bar) · [`bauhaus-badge-matrix`](https://trungtien-org.github.io/forma-ui/docs/bauhaus-badge-matrix) · [`tui-status-bar`](https://trungtien-org.github.io/forma-ui/docs/tui-status-bar) · [`tui-pane`](https://trungtien-org.github.io/forma-ui/docs/tui-pane) · [`editorial-poster-card`](https://trungtien-org.github.io/forma-ui/docs/editorial-poster-card) · [`metric-specimen`](https://trungtien-org.github.io/forma-ui/docs/metric-specimen) · [`theme-specimen-bar`](https://trungtien-org.github.io/forma-ui/docs/theme-specimen-bar) · [`split-flap-studio`](https://trungtien-org.github.io/forma-ui/docs/split-flap-studio) · [`swiss-poster-composer`](https://trungtien-org.github.io/forma-ui/docs/swiss-poster-composer)

### 7. Data Visualization & Operations Blocks (8)
[`data-table`](https://trungtien-org.github.io/forma-ui/docs/data-table) · [`data-flow`](https://trungtien-org.github.io/forma-ui/docs/data-flow) · [`kanban-board`](https://trungtien-org.github.io/forma-ui/docs/kanban-board) · [`timeline`](https://trungtien-org.github.io/forma-ui/docs/timeline) · [`uptime-heatmap`](https://trungtien-org.github.io/forma-ui/docs/uptime-heatmap) · [`swiss-chart`](https://trungtien-org.github.io/forma-ui/docs/swiss-chart) · [`stat-bar`](https://trungtien-org.github.io/forma-ui/docs/stat-bar) · [`leaderboard`](https://trungtien-org.github.io/forma-ui/docs/leaderboard)

### 8. AI, Agent & Developer Console Blocks (6)
[`ai-agent-card`](https://trungtien-org.github.io/forma-ui/docs/ai-agent-card) · [`execution-trace`](https://trungtien-org.github.io/forma-ui/docs/execution-trace) · [`full-chat`](https://trungtien-org.github.io/forma-ui/docs/full-chat) · [`prompt-library`](https://trungtien-org.github.io/forma-ui/docs/prompt-library) · [`interactive-terminal`](https://trungtien-org.github.io/forma-ui/docs/interactive-terminal) · [`notification-center`](https://trungtien-org.github.io/forma-ui/docs/notification-center)

### 9. Workspace & Productivity Blocks (8)
[`app-shell`](https://trungtien-org.github.io/forma-ui/docs/app-shell) · [`control-center`](https://trungtien-org.github.io/forma-ui/docs/control-center) · [`focus-timer`](https://trungtien-org.github.io/forma-ui/docs/focus-timer) · [`project-checklist`](https://trungtien-org.github.io/forma-ui/docs/project-checklist) · [`export-panel`](https://trungtien-org.github.io/forma-ui/docs/export-panel) · [`palette-picker`](https://trungtien-org.github.io/forma-ui/docs/palette-picker) · [`audio-deck`](https://trungtien-org.github.io/forma-ui/docs/audio-deck) · [`questionnaire`](https://trungtien-org.github.io/forma-ui/docs/questionnaire)

### 10. SaaS, Marketing & Interactive Delight Blocks (8)
[`pricing-table`](https://trungtien-org.github.io/forma-ui/docs/pricing-table) · [`auth-card`](https://trungtien-org.github.io/forma-ui/docs/auth-card) · [`marketing-showcase`](https://trungtien-org.github.io/forma-ui/docs/marketing-showcase) · [`kinetic-404`](https://trungtien-org.github.io/forma-ui/docs/kinetic-404) · [`weather-grid-card`](https://trungtien-org.github.io/forma-ui/docs/weather-grid-card) · [`folder-deck`](https://trungtien-org.github.io/forma-ui/docs/folder-deck) · [`floating-dock`](https://trungtien-org.github.io/forma-ui/docs/floating-dock) · [`window-frame`](https://trungtien-org.github.io/forma-ui/docs/window-frame)

### 11. Full-App Interactive Templates (4)
[`template-agency-portfolio`](https://trungtien-org.github.io/forma-ui/docs/template-agency-portfolio) · [`template-ops-splitflap`](https://trungtien-org.github.io/forma-ui/docs/template-ops-splitflap) · [`template-financial-tui`](https://trungtien-org.github.io/forma-ui/docs/template-financial-tui) · [`template-tui-portfolio`](https://trungtien-org.github.io/forma-ui/docs/template-tui-portfolio)

---

## AI-Native Ecosystem: Standalone CLI, Stdio MCP, 8 Skills & `llms.txt`

Forma UI is engineered so coding agents (Claude Code, Cursor, Codex, Antigravity) can inspect, compose, and scaffold components accurately with zero hallucinations.

### Standalone CLI (`@trungtien-org/forma-ui-cli`)
Bundles `dist/assets/r/*.json`, `dist/assets/skills/`, and `dist/assets/llms.txt` inside the build with remote fallback to `https://trungtien-org.github.io/forma-ui/r/`, running **100% independently from any working directory** (verified from `/tmp`):

```bash
node packages/cli/dist/index.js list
node packages/cli/dist/index.js add forma-provider split-flap-board swiss-railway-clock
node packages/cli/dist/index.js skill list
node packages/cli/dist/index.js skill add swiss-grid split-flap-mechanics
node packages/cli/dist/index.js mcp
```

### Stdio MCP Server (`forma-ui-mcp`)
Add to your MCP client config:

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

Exposes **8 live JSON-RPC tools**: `list_components`, `search_components`, `get_component`, `list_themes_and_tokens`, `list_skills`, `get_skill`, `get_typography_guide`, and `generate_split_flap_spec`.

### 8 Modular `forma-*` AI Skills (`skills/catalog.json`)

| Skill | Kind | Focus |
|---|---|---|
| `forma-swiss-grid` | Executable | Müller-Brockmann 12-col mathematical grid & DIN ISO 216 calculator (`din-grid.mjs`) |
| `forma-bauhaus-geometry` | Playbook | Kandinsky Primary Triad (`■ ▲ ●`) & Herbert Bayer Constructivist asymmetry |
| `forma-neo-brutal-surface` | Playbook | 3px solid ink frames, hard shadows, press physics & glare-free Dark calibration |
| `forma-high-density-tui` | Playbook | Box-drawing panes `┌─[ PANEL ]─┐`, `[1–5]` / `[J/K]` keyboard-first telemetry |
| `forma-split-flap-mechanics` | Executable | Solari/Vestaboard split-flap matrices (`flap-matrix.mjs`), acoustic SFX & SBB clock |
| `forma-kinetic-typography` | Playbook | Word-level kinetic headlines preserving Vietnamese diacritics & reduced motion |
| `forma-bilingual-vietnamese` | Playbook | `Space Grotesk` + `Be Vietnam Pro` + `IBM Plex Mono` vertical diacritic clearance |
| `forma-mcp-registry` | Executable | `@registry` pragma authoring, `/r/*.json` integrity checker (`check-registry.mjs`) & MCP |

- **Machine-Readable Index:** [`https://trungtien-org.github.io/forma-ui/llms.txt`](https://trungtien-org.github.io/forma-ui/llms.txt)
- **Registry Index JSON:** [`https://trungtien-org.github.io/forma-ui/r/registry.json`](https://trungtien-org.github.io/forma-ui/r/registry.json)

---

## Accessibility & Quality Benchmarks

| Verification Gate | Status (`v2.4.0`) | Details |
|---|---|---|
| **Knowns UI Skills Checkers (`5/5`)** | **0 errors · 0 warnings** | `knu-accessibility`, `knu-alignment`, `knu-data-presentation`, `knu-motion-choreography`, `knu-surface-theming` audited across all `packages/ui/src` & `apps/web/src` files |
| **Keyboard & Focus Visible** | **10/10 theme × mode pairs** | Universal high-contrast `:focus-visible` ring (`--forma-focus-ring`), native `<button>`/`<a>` semantics, global `[1–5]` movement + `[M]` mode + `[G]` grid + `[⌘K]` palette hotkeys |
| **OS Reduced Motion** | **0 running animations** | `FormaProvider` automatically reads & subscribes to `prefers-reduced-motion: reduce`, paired with CSS kill rules |
| **Bilingual EN / VI Typography** | **Zero diacritic clipping** | Dynamic `<html lang="en|vi">`, word-level kinetic segmentation, generous leading for stacked marks (`Ế, Ệ, Ổ, Ộ, Ữ, Ẫ, Ỷ, Đ`), minimum readable `11px`/`12px` mono |
| **Live Showcase Coverage** | **117 / 117 (100%)** | Automated `scripts/verify-showcase-coverage.mjs` enforces every registry item has a live interactive demo + `/docs/:slug` page |
| **Real `shadcn` & Out-of-Repo Smoke** | **PASS (exit 0)** | Fresh Vite + React 19 + Tailwind v4 install from `/tmp` (`tsc --noEmit && vite build`) + CLI & MCP executed outside monorepo from `/tmp` |
| **Playwright Visual QA** | **PASS (Desktop + 390px Mobile)** | Visually inspected across all 5 movements × Light/Dark, EN/VI, `/docs/:slug`, Templates, `/releases`, 404, and 390px mobile (0 horizontal overflow) |

---

## Local Development

```bash
npm install
npm run dev              # Launch bilingual EN/VI showcase on http://localhost:5174
npm run typecheck        # Strict TypeScript across packages/ui, packages/cli, apps/web
npm test                 # Vitest (UI) + Node test runner (CLI/MCP + Registry integrity) + 117/117 coverage guard
npm run build            # Build UI, regenerate registry/llms.txt/sitemap.xml, bundle CLI assets, build web
npm run build:registry   # Regenerate apps/web/public/r/*.json, llms.txt & sitemap.xml
```

### Design & Benchmark Docs
- **Competitor Study (`v2.3`):** [docs/competitor-study.md](./docs/competitor-study.md)
- **Research & Design Manifesto:** [docs/research-and-manifesto.md](./docs/research-and-manifesto.md)
- **Full Changelog:** [CHANGELOG.md](./CHANGELOG.md)

---

## Sister Libraries in `trungtien-org`

All 7 open-source React 19 + Tailwind CSS v4 libraries in `trungtien-org` share dual packaging + shadcn Registry JSON + bilingual EN/VI craftsmanship while each exploring a distinct visual paradigm:

| Library | Visual Paradigm | Movements / Themes | Repository & Live Docs |
|---|---|---|---|
| **[`nibble-ui`](https://github.com/trungtien-org/nibble-ui)** | Multi-Era Pixel Art & Retro Computing | 8-Bit · Game Boy · 16-Bit RPG · Win98 · Neo-Pixel | [GitHub](https://github.com/trungtien-org/nibble-ui) · [Live](https://trungtien-org.github.io/nibble-ui/) |
| **[`dial-ui`](https://github.com/trungtien-org/dial-ui)** | Tactile Industrial Hardware & Synthesizers | Rams · Field · Eurorack · Avionics · Oscilloscope | [GitHub](https://github.com/trungtien-org/dial-ui) · [Live](https://trungtien-org.github.io/dial-ui/) |
| **[`folio-ui`](https://github.com/trungtien-org/folio-ui)** | Tactile Print, Paper & Editorial Surfaces | Risograph · Broadsheet · Notebook · Blueprint · Zine | [GitHub](https://github.com/trungtien-org/folio-ui) · [Live](https://trungtien-org.github.io/folio-ui/) |
| **[`inkwell-ui`](https://github.com/trungtien-org/inkwell-ui)** | Hand-Drawn Ink, Watercolor & Illustration | Ink · Draft · Watercolor · Woodblock · Chalk | [GitHub](https://github.com/trungtien-org/inkwell-ui) · [Live](https://trungtien-org.github.io/inkwell-ui/) |
| **[`prism-ui`](https://github.com/trungtien-org/prism-ui)** | Optical Glass, Dynamic Lighting & Ceramic | Liquid Glass · Acrylic · Ceramic · Anodized · Obsidian | [GitHub](https://github.com/trungtien-org/prism-ui) · [Live](https://trungtien-org.github.io/prism-ui/) |
| **[`forma-ui`](https://github.com/trungtien-org/forma-ui)** *(You are here)* | Graphic Design, Swiss Grid & Kinetic Typography | Swiss · Bauhaus · Neo-Brutal · High-Density TUI · Kinetic Poster | [GitHub](https://github.com/trungtien-org/forma-ui) · [Live](https://trungtien-org.github.io/forma-ui/) |
| **[`gov-ui`](https://github.com/trungtien-org/gov-ui)** | Authoritative Institutional & Public Portals (WCAG AAA) | 5 Institutional & Civic Themes · Vietnamese-First Typography | [GitHub](https://github.com/trungtien-org/gov-ui) · [Live](https://trungtien-org.github.io/gov-ui/) |

---

## Contributing

Contributions are welcome! Please ensure all pull requests preserve zero pixel-art drift, adhere to the `--forma-*` token contract, include bilingual EN/VI labels where applicable, and pass the full verification suite:

```bash
npm run typecheck && npm test && npm run build && npm run build:registry
```

## License

MIT © 2026 `trungtien-org` — see [LICENSE](./LICENSE).
