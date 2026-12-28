---
name: forma-swiss-grid
description: Construct Josef Müller-Brockmann 12-column exposed grids and DIN √2 ratios with Forma UI.
---

# Swiss 12-Column Grid & DIN Proportions

- Wrap layouts in `<SwissGridSystem columns={12} showRuler showGuides />` or toggle `gridOverlay` in `<FormaProvider>`.
- Align vertical rhythm to `--forma-unit: 4px`.
- Use `.forma-tabular` on all numeric indices, clocks, and telemetry tables.
- Keep corners at `0px` (`--forma-radius: 0px`) and use `1px` hairlines (`--forma-border-subtle`).

## Helper Script
Run `scripts/din-grid.mjs --width 1440 --columns 12` to compute exact column widths, gutter ratios, and DIN $\sqrt{2}$ frame dimensions.
