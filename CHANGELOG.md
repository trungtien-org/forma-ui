# Changelog

All notable changes to **Forma UI** are documented in this file.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and [Semantic Versioning](https://semver.org/).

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
