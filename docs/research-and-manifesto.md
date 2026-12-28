# Forma UI — Research & Original Design Manifesto

> **Mathematical precision, mechanical motion, and typographic clarity for React 19 & Tailwind CSS v4.**

`forma-ui` is an original open-source component system rooted in five foundational visual communication disciplines: **Swiss International Typographic Style**, **Bauhaus Dessau Constructivism**, **Contemporary Neo-Brutalism**, **High-Density Terminal UI (TUI)**, and **Kinetic Exhibition Posters**. It is intentionally **non-pixel**: every surface is governed by geometric ratios, crisp vector hairlines, electromechanical motion physics, and disciplined multilingual typography.

---

## 1. Research Synthesis & Primary Inspirations

### 1.1 Josef Müller-Brockmann & Swiss International Typographic Style (Zürich / Basel)
- **Source Principles:** *Grid Systems in Graphic Design* (*Raster Systeme für die visuellen Gestaltung*, 1981), DIN ISO 216 ($\sqrt{2} \approx 1.414$) proportions, and the Golden Section ($\phi \approx 1.618$).
- **Key Findings:**
  - The grid is an instrument of **objective order, credibility, and reading velocity**, not decoration.
  - Margins and negative space (*Satzspiegel*) are active structural elements anchoring hierarchy.
  - Line length, leading (*Zeilendurchschuss*), and flush-left rag are strictly coupled to type size so multi-language content stays aligned across columns.
- **Original Synthesis in `forma-ui` (`swiss`):**
  - Exposed 12-column mathematical grid overlay (`gridOverlay` in `<FormaProvider>` and `<SwissGridSystem>`).
  - `1px` architectural hairlines, `0px` corners, tabular index coordinates (`01`, `02`, `A1–L12`), Signal Red (`#E1251B`) accent against archival paper (`#F7F7F5`) or carbon ink (`#0B0B0C`).

### 1.2 Bauhaus Dessau Geometry & Herbert Bayer Typography (1923–1932)
- **Source Principles:** Wassily Kandinsky's 1923 Bauhaus color-form correspondence survey (**Yellow = Triangle**, **Red = Square**, **Blue = Circle**) and Herbert Bayer's *New Typography* at the Dessau Printing & Advertising Workshop (1925).
- **Key Findings:**
  - Elementary geometric forms and primary hues create instant visual indexing without ornamental clutter.
  - Asymmetrical grid balance paired with stark sans-serif hierarchies drives industrial clarity.
- **Original Synthesis in `forma-ui` (`bauhaus`):**
  - Warm archival cream paper (`#F5F0E1`) / Prussian charcoal (`#12151C`) with `2px` ink boundaries, primary-color structural accent strips, and `<BauhausBadgeMatrix>` encoding live states via Kandinsky's geometric triad.

### 1.3 Swiss Federal Railways (SBB) Station Clock Mechanics (Hans Hilfiker, 1944 / 1953)
- **Source Principles:** Hans Hilfiker's master-slave station clock network engineered with Moser-Baer (Mobatime).
- **Key Findings:**
  - Because rail timetables operate on the exact minute, all station clocks jumped their minute hands simultaneously on a 60-second central electrical impulse.
  - The iconic red conductor-baton (*Abfahrschale*) second hand ran on an independent motor geared slightly fast — completing 360° in **58.5 seconds**, then **pausing for 1.5 seconds at 12 o'clock** until the master impulse jumped the minute hand and released the next sweep.
  - Numeral-free dial with heavy geometric hour bars maximizes legibility from 100+ meters.
- **Original Synthesis in `forma-ui` (`<SwissRailwayClock>`):**
  - Faithful vector dial proportions with real-time **58.5s sweep + 1.5s top-pause + synchronous minute jump**, plus an optional inspection mode (`speed` multiplier & phase readout) so engineers and designers can observe the electromechanical pause cycle directly.

### 1.4 Solari di Udine & Vestaboard Split-Flap Mechanics (1956–Present)
- **Source Principles:** Remigio Solari & Gino Valle's *Compasso d'Oro*-winning split-flap boards (1962) and Vestaboard's 64-character rotary flap drums.
- **Key Findings:**
  - Each character cell cycles sequentially through a physical drum of hinged plastic flaps held by gravity; zero power is needed at rest.
  - Transition choreography (`classic` parallel change, `wave` column ripple, `cascade` staggered drift) turns abstract telemetry updates into tactile public choreography.
  - The acoustic signature — a cascading *clack-clack-clack* of hinged vanes — signals state changes audibly without intrusive beeps.
- **Original Synthesis in `forma-ui` (`<SplitFlapBoard>` & `<SplitFlapStudio>`):**
  - Real top/bottom split-hinge 3D CSS flip cells stepping through a character drum (`A–Z`, `0–9`, punctuation, solid color chips), `classic | wave | cascade` transitions, and an SSR-safe Web Audio mechanical flap synthesizer (`flapClack`) requiring zero external audio files.

### 1.5 Contemporary Neo-Brutalism (Gumroad & Figma Config)
- **Source Principles:** Structural honesty, thick `3px` solid ink strokes, zero-blur hard offset shadows (`5px 5px 0 #000`), high-saturation primary/electric fills with strict WCAG black/white contrast, and tactile physical press offsets (`translate` into the shadow on hover/active).
- **Original Synthesis in `forma-ui` (`brutal`):**
  - Unified component tokens automatically switch to `3px` solid borders, hard offset drop shadows, high-energy yellow/magenta/cyan accents, and physical button depression — using the exact same React JSX API.

### 1.6 High-Density Terminal UI (Bloomberg Terminal, Lazygit, Ratatui, Textual)
- **Source Principles:** Muscle-memory persistent multi-pane layouts, monochrome dark obsidian base with selective status phosphor highlights, single/double box-drawing frames with embedded top-border titles (`┌─[ PANEL ]─┐`), dense tabular data grids, and persistent contextual keyboard hint footers (`[⌘K]`, `[J/K]`, `[ESC]`).
- **Original Synthesis in `forma-ui` (`tui` + `<TuiPane>`, `<TuiStatusBar>`, `<CommandPaletteTui>`, `<IndexTable>`):**
  - Keyboard-first navigation (`J/K`, `/`, `⌘K`, `Escape`), embedded frame titles, strict tabular monospace numbers, and instant scan speed for DevOps/financial operators.

### 1.7 Bilingual English & Vietnamese Grotesque Typography
- **Research Findings on Vietnamese Diacritic Stacking:**
  - Complex stacked marks (`ế`, `ộ`, `ữ`, `ẫ`, `ệ`, `ở`) collide or blotch in poorly localized grotesque fonts.
  - **Be Vietnam Pro** (designed specifically with adaptive Vietnamese diacritic metrics) is the gold standard for body/UI legibility.
  - **Space Grotesk** delivers strong geometric Swiss/Bauhaus display presence with full Latin-Vietnamese coverage at heading scale.
  - **IBM Plex Mono** (paired with **JetBrains Mono** fallback) provides engineered industrial grotesque monospace alignment where Vietnamese diacritics remain razor-sharp even in 11–13px TUI tables.
- **Original Synthesis in `forma-ui`:**
  - Three-tier typographic token stack (`--forma-font-display`, `--forma-font-body`, `--forma-font-mono`) with `tabular-nums`, carefully tuned `line-height` (`1.12` display / `1.55` body / `1.45` mono) to prevent vertical diacritic clipping at every scale and density.

---

## 2. Core Manifesto Principles

1. **One Unified API, Five Graphic Movements:** Switching `data-forma-theme` transforms borders, elevation, motion curves, color semantics, typography rhythm, and surface geometry without changing a single line of component JSX.
2. **Math Over Ornament:** Every spacing unit derives from a `4px` base grid (`--forma-unit: 4px`), 12-column Swiss layout math, and DIN $\sqrt{2}$ proportions.
3. **Mechanical & Honest Motion:** Motion is physical, purposeful, and interruptible — 58.5s SBB sweep + 1.5s hold, hinged split-flap flip, hard brutalist press — and respects `prefers-reduced-motion` and `<FormaProvider reducedMotion>`.
4. **Zero Bloat, Dual Distribution:** Ships both as a standalone npm package (`forma-ui` + `forma-ui/styles.css` + `forma-ui/icons`) and as a shadcn-compatible Registry JSON (`/r/*.json` + `llms.txt`) with CLI, stdio MCP Server, and modular AI Skills.
5. **First-Class Bilingual EN / VI:** Vietnamese is not an afterthought; typography, spacing, documentation, studios, and templates are crafted to look authoritative in both English and Vietnamese.
