---
name: forma-high-density-tui
description: Design Bloomberg/Lazygit-inspired keyboard-first High-Density TUI workspaces with Forma UI.
---

# High-Density TUI & Keyboard Navigation

- Combine `<TuiPane>`, `<IndexTable>`, `<CommandPaletteTui>`, and `<TuiStatusBar>` under `defaultTheme="tui" defaultDensity="compact"`.
- Keep structural panes anchored (muscle-memory grid) and always display active keyboard hints (`[⌘K]`, `[J/K]`, `[/]`, `[ESC]`) in `<TuiStatusBar>`.
- Reserve saturated amber (`#f59e0b`) and emerald (`#10b981`) exclusively for focus rings, active rows, and critical telemetry states.
