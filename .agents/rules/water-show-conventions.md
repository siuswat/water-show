---
description: Project conventions and verification checklist for the water-show 3D fountain simulator.
---

# `water-show` Workspace Conventions

- **Default time of day:** Keep all venues defaulting to Day (`defaultTimeOfDay: 'day'`).
- **Water-only venues (`hasMusic: false`):** Tung Chung Citygate, Tat Tung Road Garden, Neyagawa Park (`大阪の寝屋川公園`), and Ogimachi Park (`大阪[扇町公園]`) must not show YouTube/music buttons or play background music (ambient water SFX only).
- **Synchronized nozzle counts:** Whenever adding or removing nozzles, update the count and descriptions together in `src/fountain/FountainEngine.ts`, `src/types/fountain.ts`, and `index.html`.
  - Current Canal City Hakata total: **136 nozzles** (including **15 Fan Nozzles**: 12 front arc + 3 rear-center back row, and **3 Turning Fans** on Key 7 replacing the old Water Screen).
- **Kid-friendly iPad Air 11" controls:**
  - Keep per-bank nozzle mode options directly under each key pad (opening the Quick Option Bar above the deck) and synced with the Mixer drawer.
  - Keep the bottom Control Deck full-width (`width: 100%`) with no `SPACE Surge` button, and keep the 1-tap `Hold / Latch` toggle in the top toolbar.
- **Verification before commit:**
  - Run `npm run build` (`tsc --noEmit && vite build`) and confirm exit code `0`.
  - Verify live in the browser at both iPad Air 11" landscape (`1180×820`) and portrait (`820×1180`) viewports, checking for `0` console/WebGL errors and confirming no label truncation or clipping.
  - Remember to bump/emit `version.json` cleanly via `vite.config.ts` on builds for iPad Add to Home Screen auto-update.
