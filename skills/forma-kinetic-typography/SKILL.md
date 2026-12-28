---
name: forma-kinetic-typography
description: Build exhibition-grade kinetic headlines and marquees while preserving Vietnamese diacritics and reduced-motion accessibility.
---

# Kinetic Headlines & Reduced Motion

- Use `<KineticHeadline effect="shear | wave | track-expand | split-invert" />` which animates at **word boundaries** so Vietnamese stacked diacritics (`ế`, `ộ`, `ữ`, `ẫ`) never detach or clip.
- Always honor `<FormaProvider reducedMotion>` and `@media (prefers-reduced-motion: reduce)`.
- Pause `<DataTickerBar>` automatically on hover.
