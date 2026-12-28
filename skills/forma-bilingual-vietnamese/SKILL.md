---
name: forma-bilingual-vietnamese
description: Pair Space Grotesk, Be Vietnam Pro, and IBM Plex Mono for authoritative English and Vietnamese Swiss typography.
---

# Bilingual EN/VI Grotesque Typography

- **Display:** `"Space Grotesk", "Be Vietnam Pro", sans-serif` (`line-height: 1.08–1.12`, `letter-spacing: -0.025em`).
- **Body / UI:** `"Be Vietnam Pro", "Inter", sans-serif` (`line-height: 1.55`) — specifically engineered for stacked Vietnamese diacritics.
- **Technical / TUI:** `"IBM Plex Mono", "JetBrains Mono", monospace` with `.forma-tabular` (`font-variant-numeric: tabular-nums`).
- Avoid `overflow-hidden` tight line-boxes (`leading-none`) on multi-line Vietnamese uppercase headings; use `leading-[1.08]` minimum so circumflex + acute stacks breathe cleanly.
