---
name: bgx-design
description: Establish visual identity and test the layout of a Betelgeuze prototype against its principal journey. Use before building a new prototype or exploring a new visual direction.
---

1. Read the brief, FDD, visual design template, project brand assets, and any existing selected direction. Record what the owner provided or approved, plus what you inferred. Keep logos intact and confirm intended variants, type, colors, theme, density, icon family, language, and accessibility where consequential.
2. Calibrate semantic tokens and reusable shadcn/ui compositions using representative content on the most important screen. If the owner specified a direction, render one. If navigation or task structure is materially unresolved, compare up to three meaningful compositions using the same content, state, brand, and viewport. Explain their task tradeoffs and record the selected direction and authority.
3. Render the selected composition on desktop and a narrow mobile viewport. Check realistic copy length, priority, focus, contrast, overflow, core control states and supported locales. Record evidence and open issues. Reuse an approved direction for focused iterations.
4. Update `docs/DESIGN.md`, affected view specifications and decisions in `docs/FDD.md`, and record `betelgeuze phase design`. Continue with `bgx-build`.
