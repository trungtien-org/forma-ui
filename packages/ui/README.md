# `@trungtien-org/forma-ui` (`v2.4.0`)

**Swiss Graphic, Bauhaus, Neo-Brutal, High-Density TUI & Kinetic Poster component library for React 19 & Tailwind CSS v4.**

[![Live Showcase](https://img.shields.io/badge/Live_Showcase-GitHub_Pages-e1251b?style=flat-square)](https://trungtien-org.github.io/forma-ui/)
[![Registry](https://img.shields.io/badge/shadcn_Registry-117_Items-111111?style=flat-square)](https://trungtien-org.github.io/forma-ui/r/registry.json)
[![Icons](https://img.shields.io/badge/Geometric_Icons-48_SVG-1d4ed8?style=flat-square)](https://trungtien-org.github.io/forma-ui/icons)
[![License: MIT](https://img.shields.io/badge/License-MIT-0e7c47?style=flat-square)](./LICENSE)

---

## Quick Start

### Option 1 (Recommended — Works Immediately via shadcn Registry)
Every item in the **117-item registry** ships with rewritten `@/lib/forma/*` and `@/components/ui/forma/*` imports, full-URL `registryDependencies`, and auto-inferred npm dependencies:

```bash
npx shadcn@latest add https://trungtien-org.github.io/forma-ui/r/forma-provider.json
npx shadcn@latest add https://trungtien-org.github.io/forma-ui/r/button.json
npx shadcn@latest add https://trungtien-org.github.io/forma-ui/r/split-flap-board.json
npx shadcn@latest add https://trungtien-org.github.io/forma-ui/r/template-tui-portfolio.json
```

Import the generated stylesheet once in your app entry CSS:

```css
@import "./styles/forma/index.css";
```

### Option 2 · From GitHub / Local Workspace Build
> **Distribution Transparency:** `@trungtien-org/forma-ui` (`v2.4.0`) is currently distributed via GitHub and local builds/tarballs and has **not** been published on npmjs.org yet. **Never** run unscoped `npm install forma-ui` — that unscoped name on npmjs belongs to an unrelated third-party package.

```bash
git clone https://github.com/trungtien-org/forma-ui.git
cd forma-ui && npm install && npm run build
```

---

## Five Graphic Movements (`data-forma-theme`)

| # | Theme ID | Movement | Visual Signature |
|---|---|---|---|
| `01` | `swiss` | **Swiss International Style** | Cold archival paper, `0px` corners, `1px` hairlines, 12-col drafting grid, Signal Red `#E1251B` |
| `02` | `bauhaus` | **Bauhaus Dessau** | Exclusive asymmetric Constructivist layout, warm Dessau paper, `2px` ink frames, Kandinsky Triad (`■ ▲ ●`) |
| `03` | `brutal` | **Neo-Brutalism** | Heavy `3px` borders, `6px 6px 0` hard shadows, calibrated glare-free Dark mode (`#141416` / `#D6D2C4` / `#E8CF24`) |
| `04` | `tui` | **High-Density TUI** | `IBM Plex Mono`, box-drawing panes `┌─[ PANEL ]─┐`, `[1–5]` / `[⌘K]` keyboard-first rails |
| `05` | `poster` | **Kinetic Exhibition Poster** | Full-bleed exhibition band, DIN $\sqrt{2}$ uppercase display type (Vietnamese diacritic-safe), Cobalt & Vermilion |

---

## Example Usage

```tsx
import {
  FormaProvider,
  SplitFlapBoard,
  SwissRailwayClock,
  KineticHeadline,
  Button,
} from "@trungtien-org/forma-ui";
import "@trungtien-org/forma-ui/styles.css";

export function App() {
  return (
    <FormaProvider defaultTheme="swiss" defaultMode="light" defaultDensity="balanced">
      <KineticHeadline
        text="Mathematical Precision"
        effect="mechanical"
        indexTag="01 / SWISS"
        accentWordIndex={1}
      />
      <SplitFlapBoard
        columns={18}
        rows={2}
        variant="departure"
        rowAccents={["default", "accent"]}
        showSoundToggle
        header="ZÜRICH HB · LIVE"
        lines={["■ IC3  ZURICH 14:07", "● SE1  SAIGON 19:30"]}
      />
      <SwissRailwayClock station="ZÜRICH HB" />
      <Button variant="primary" shortcut="⌘K">Execute</Button>
    </FormaProvider>
  );
}
```

## Exports
- `@trungtien-org/forma-ui` — `FormaProvider`, `useForma`, 65 Base UI components (including 12 v2.4 micro-components), 45 signature & app blocks, 4 full-app templates, and all TypeScript types.
- `@trungtien-org/forma-ui/icons` — 48 geometric 24×24 Swiss SVG icons (`FORMA_ICONS`, `FORMA_ICON_NAMES`).
- `@trungtien-org/forma-ui/styles.css` — Compiled standalone CSS with all 5 themes × Light/Dark, density modifiers, focus rings, and OS `prefers-reduced-motion` support.

See the root [README.md](../../README.md), [CHANGELOG.md](../../CHANGELOG.md), and live documentation at https://trungtien-org.github.io/forma-ui/.
