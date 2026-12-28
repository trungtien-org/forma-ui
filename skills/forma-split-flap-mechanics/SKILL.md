---
name: forma-split-flap-mechanics
description: Author Solari/Vestaboard SplitFlapBoard matrices and Hans Hilfiker 58.5s+1.5s SBB SwissRailwayClock displays.
---

# Split-Flap Boards & SBB Clock Physics

- Use `<SplitFlapBoard columns={22} rows={5} transition="wave" lines={[...]} />` with Bauhaus color chips (`■` red, `▲` yellow, `●` blue, `◆` green, `▪` vermilion).
- Pair departure/ops boards with `<SwissRailwayClock station="ZÜRICH HB" />`, which sweeps 360° in **58.5 seconds** and holds **1.5 seconds** at 12:00 before jumping the minute hand synchronously.
- Run `scripts/flap-matrix.mjs` to format fixed-width line arrays cleanly.
