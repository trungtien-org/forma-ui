# Changelog

All notable changes to **Forma UI** are documented in this file.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and [Semantic Versioning](https://semver.org/).

## [2.4.0] — 2026-12-30

### Added
- **12 New Graphic & Typographic Micro-Components (105 → 117 Registry Items):**
  - `SegmentedControl` (`segmented-control`): GPU-transform sliding indicator with roving `tabIndex`, arrow/Home/End keyboard navigation, and reduced-motion parity.
  - `NumberStepper` (`number-stepper`): Tabular-nums numeric stepper with min/max/step clamping, press-and-hold repeat, tactile `0.94` press scale, and spinbutton ARIA semantics.
  - `StatusDot` (`status-dot`): 5-tone geometric status indicator with movement-adaptive shape and reduced-motion-safe pulse.
  - `IndexCallout` (`callout`): Swiss editorial indexed callout (`01 / NOTE`, `role="note"`) with max 2-layer hairline framing and action slot.
  - `CopyField` (`copy-field`): Single-line architectural command/URL copy field with width-stable `Copy`/`Copied` grid swap (`70–110ms`) and polite `aria-live` announcement.
  - `InlineEdit` (`inline-edit`): Zero-layout-shift inline editor with validation, `Enter`/`Escape` handling, and 16px mobile input safety.
  - `AvatarGroup` (`avatar-group`): Overlapping geometric avatar stack with cutout borders and tabular `+N` overflow counter.
  - `GeometricRating` (`rating`): Bauhaus/Swiss `1..max` selector using optically balanced squares, circles, triangles, or bars with radiogroup keyboard nav.
  - `SteppedSparkline` (`sparkline`): Zero-dependency stepped SVG sparkline with pointer/keyboard crosshair scrubber and tabular-nums readout.
  - `GridMeter` (`meter`): 12-segment calibrated `role="meter"` with automatic normal/inverted `OK / WARN / HIGH / LOW` threshold labels.
  - `EmptyState` (`empty-state`): Minimalist grid-aligned empty state (`role="status"`) with geometric SVG mark and action slots.
  - `SplitPane` (`split-pane`): Grid-snapping (`snapColumns`) horizontal/vertical two-pane layout with pointer/keyboard resize, double-click reset, and auto single-column mobile collapse.
- **Unit Test Suite (`packages/ui/src/__tests__/forma-v24.test.tsx`):** Added full behavior, keyboard, ARIA, edge-case, and reduced-motion coverage for all 12 new components plus `ThemeSpecimenBar` embedded mode and `FormaProvider` `colorScheme` sync.

### Changed
- **4-Tier Movement-Calibrated Motion & Surface Tokens:** Added `--forma-dur-fast/base/slow/glide`, `--forma-ease-out`, `--forma-ease-glide`, `color-scheme: light/dark` sync, 1-frame `[data-forma-switching="true"]` transition-storm suppression, `.forma-touch-target` (44×44px coarse pointer hit areas), `.forma-text-swap`, `.forma-fold`, and compositor-only `.forma-skeleton` shimmer.
- **Showcase & Theme Craft Overhaul:** Reduced nested border soup across Hero/KPI/Docs, widened Bauhaus desktop hero copy column (`5/7`), added 1-tap mobile 5-movement quick strip in header, fixed Vietnamese diacritic breathing room on Poster/Brutal accents, wrapped hover transforms in `@media (hover: hover) and (pointer: fine)`, fixed TUI chrome rail width & danger hover exclusion, integrated `SegmentedControl`, `CopyField`, `StatusDot`, and `EmptyState` across `apps/web`, and enabled `"mechanical"` kinetic mode in `StudiosSection`.
- **7/7 Strict UI Quality Checkers = 0 Issues:** Fixed all 10 baseline findings (`fractional-pixel`, `unpaired-light-utility`, `ios-input-zoom`, `uncapped-fixed-width`, `vh-without-dvh` + `overflow-x: clip`) and upgraded `Input`, `Textarea`, `SecretField`, `CodeBlock`, `Switch`, `Dialog`, `Button`, and `KineticHeadline`.
- Synchronized all workspaces, registry (`117 items`), CLI/MCP, `skills/catalog.json`, `llms.txt`, `sitemap.xml`, `README.md`, and `/releases` to `v2.4.0`.

## [2.3.0] — 2026-12-29

### Added
- **Direct Competitor Study (`docs/competitor-study.md`):** Visual & architectural benchmark of 9 graphic, brutalist, Swiss, TUI, and kinetic libraries (`Bruto UI`, `BoldKit`, `stream/ui`, `Standard`, `Ely NSH UI`, `AsciiUI`, `BotMR Toolpack`, `KODRANKA`, `Inth Relay`) based on direct Playwright inspection.
- **Departure Split-Flap & Per-Row Accents (`SplitFlapBoard`):** Added `variant="solari" | "departure"`, `rowAccents` (`"default" | "accent" | "warning" | "success"`), `showSoundToggle` for inline Web Audio acoustic control, and machined upper/lower half-tile depth panels.
- **Mechanical Kinetic Mode & Swiss Registration (`KineticHeadline` & `SwissGridSystem`):** Added `effect="mechanical"` and `indexTag` to `KineticHeadline`, plus right-edge vertical caliper ruler ticks (`showCaliper`) and `sheetCode` registration bar to `SwissGridSystem`.
- **Keyboard-First Movement Switching & Differentiator Proof Bar:** Added global `[1]`–`[5]` movement hotkeys, `[M]` Light/Dark toggle, and `[G]` 12-col Swiss Grid toggle (safely ignored inside form fields), plus a live **"1 API · 5 Movements — Toggle Neo-Brutal ↔ Swiss + Exclusive Bauhaus"** bar on the Overview page.

### Changed
- **Open-Source Documentation Overhaul (`README.md`, `packages/ui/README.md`, `packages/cli/README.md`):** Rewrote documentation to top-tier open-source standards with 5 fresh visually-verified `v2.3.0` screenshots, complete 105-item catalog linked directly to `/docs/:slug`, shadcn-first Quick Start, AI-Native MCP/Skills guide, accessibility benchmarks, and the 7-library `trungtien-org` Sister Libraries table.
- Synchronized all workspaces, CLI banner, MCP `serverInfo`, `skills/catalog.json`, `llms.txt`, `sitemap.xml`, and `/releases` to `v2.3.0`.

## [2.2.0] — 2026-12-29

### Added
- **Terminal Portfolio Template (`TemplateTuiPortfolio` / `template-tui-portfolio`):** Interactive terminal developer portfolio with executable shell commands (`whoami`, `projects`, `stack`, `timeline`, `contact`, `open <01..03>`, `clear`), project inspector pane, keyboard quick-tabs, and persistent `TuiStatusBar` (bringing total templates to 4 and live registry items to **105**).
- **Real SPA Router & Dedicated Component Docs (`/docs/:slug`):** Clean URL routing across `/`, `/components`, `/blocks`, `/docs/:slug` (105 dedicated detail pages with live preview, props/registry metadata, JSX snippet, and shadcn install commands), `/studios`, `/templates`, `/icons`, `/skills`, `/releases`, and a real **404 route** powered by `Kinetic404`.
- **Releases & SEO Foundation:** Added `/releases` page, `CHANGELOG.md`, geometric `favicon.svg`, `og-image.svg`, OpenGraph/Twitter meta tags, `robots.txt`, auto-generated `sitemap.xml`, and real footer links (GitHub, Registry JSON, `llms.txt`, Releases, MIT License).
- **Standalone CLI & MCP Assets:** Bundled `dist/assets/r/`, `dist/assets/skills/`, and `dist/assets/llms.txt` inside `@trungtien-org/forma-ui-cli` with remote registry fallback so CLI & MCP work 100% outside the monorepo (verified from `/tmp`).
- **Registry Integrity & Out-of-Repo Tests:** Added automated checks enforcing 0 relative TS/TSX imports in `/r/*.json`, 100% full-URL `registryDependencies`, CLI/MCP execution from `/tmp`, and OS `prefers-reduced-motion` sync.

### Changed
- **Scoped Package Naming & Honest Distribution:** Renamed workspaces to `@trungtien-org/forma-ui` and `@trungtien-org/forma-ui-cli`, synchronized all versions to `2.2.0`, copied `LICENSE` (MIT) into both packages, removed every unsafe `npm install forma-ui` command (unscoped name belongs to an unrelated package), and promoted `npx shadcn@latest add https://trungtien-org.github.io/forma-ui/r/<slug>.json` as the primary zero-clone installation path.
- **Working shadcn Registry Generator:** Rewrote `scripts/build-registry.mjs` to emit full-URL `registryDependencies`, rewrite all relative TS/TSX imports to `@/lib/forma/*` and `@/components/ui/forma/*`, and auto-infer all npm dependencies (`@base-ui/react`, `class-variance-authority`, `clsx`, `tailwind-merge`).
- **Neo-Brutal Dark Overhaul:** Redesigned `[data-forma-theme="brutal"][data-forma-mode="dark"]` with glare-free charcoal-obsidian surfaces (`#141416` / `#1c1c20`), warm chalk ink borders (`#d6d2c4`), solid dark shadows, and calibrated ochre-acid (`#e8cf24`) accents.
- **Bauhaus & 5-Movement Structural Layouts:** Elevated Bauhaus Dessau with 2px whole-pixel structural rules and asymmetric Constructivist hero framing, and added distinct per-movement hero, section header, and Split-Flap chassis structures across all 5 movements.
- **Knowns UI Skills (`knu-*`) & Accessibility Audit:** Achieved 0 issues across `knu-accessibility`, `knu-alignment`, `knu-data-presentation`, `knu-motion-choreography`, and `knu-surface-theming`. Added universal `:focus-visible` outlines across all 10 theme × mode pairs, OS `prefers-reduced-motion` auto-detection & CSS media kill rules, dynamic `<html lang="vi|en">` & `document.title` updates, minimum 11px/12px readable typography, generous Vietnamese diacritic line-height (`Ế Ộ Ữ Ẫ`), and compact mobile header + responsive Split-Flap layout at 390px.

## [2.1.0] — 2026-12-29

### Changed
- Major visual overhaul across all 5 graphic movements with distinct side-by-side mini-posters on the Overview page.
- Improved contrast and movement styling for Bauhaus, Neo-Brutal, TUI, and Kinetic Poster themes.

## [2.0.0] — 2026-12-28

### Added
- Expanded library to 104 live items (3 foundations, 53 Base UI components, 15 signature blocks, 30 App/Data/AI/Workspace/SaaS blocks, 3 full-app templates).
- Added automated `verify-showcase-coverage.mjs` live demo coverage guard.

## [1.0.0] — 2026-12-28

### Added
- Initial release of Forma UI with 5 graphic movements (`swiss`, `bauhaus`, `brutal`, `tui`, `poster`), `FormaProvider`, `SplitFlapBoard`, `SwissRailwayClock`, 48 geometric SVG icons, CLI, stdio MCP server, and 8 modular AI skills.
