---
name: forma-neo-brutal-surface
description: Build high-contrast Neo-Brutalist interfaces with zero-blur hard offset shadows and mechanical press physics.
---

# Neo-Brutalist Surfaces & Press Physics

- Enable `defaultTheme="brutal"` on `<FormaProvider>`.
- Never introduce soft blurred drop shadows; preserve `--forma-shadow: 5px 5px 0px #000000` (or `#ffde00` in dark mode).
- Pair electric fills (`#ffde00`, `#ff3b9a`, `#00e5ff`) strictly with pure `#000000` foreground ink for WCAG AAA readability.
- Use `.forma-interactive` so buttons physically depress into their hard offset shadow on hover/active.
