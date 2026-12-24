# ORBIT — INFINITY

A retrofuturistic commercial space tourism landing page and booking experience inspired by 1960s–70s Swiss aerospace posters and modern editorial design.

**Live Demo:** https://orbit-infinity.vercel.app  
**Repository:** https://github.com/iyadlahmer/orbit-infinity

---

## Tech Stack

- **Framework:** Next.js 16 (App Router) & React 19
- **Language:** Strict TypeScript (`strict: true`, zero `any`)
- **Styling:** Tailwind CSS v4 + semantic CSS custom properties (`:root`)
- **Fonts:** `Space Grotesk`, `Inter`, and `JetBrains Mono` via `next/font/google`
- **Architecture:** Server-first (React Server Components for layout and static sections, `'use client'` isolated strictly to interactive leaf components)
- **Web Platform First:** Native `<dialog>` modals & drawers, HTML constraint validation + CSS `:has()`, and CSS `@container` queries

---

## Features

- **Dual Editorial Themes:** Light default (**Archival Editorial** — bone paper `#F6F5F0` & electric cobalt `#0B24FB`) and dark mode (**Orbital Obsidian** — `#090B10` & `#3B5BFF`) with `prefers-color-scheme` support, `localStorage` persistence, and zero FOUC.
- **Poster Hero (`INFINITY`):** Edge-to-edge fluid display typography, procedural HTML5 Canvas monochrome halftone EVA astronaut with GPU pointer parallax (`translate3d`), vertical `SCROLL TO EXPLORE` progress rail, and a live `ORBITAL 07` countdown synced via `Date.now()` + `visibilitychange`.
- **Mission & Earthrise Grid:** Asymmetric 3-column Swiss layout featuring a procedural cobalt/halftone Earthrise canvas with subtle starfield drift and a **Mission Briefing** `<dialog>` running a live HTML5 Canvas CRT orbital telemetry radar.
- **Destinations Catalogue (`@container`):** Vintage aerospace catalogue cards (`01-LEO`, `02-LUN`, `03-TRQ`) with tabular telemetry matrices, GPU hover zoom (`scale(1.06)`), expandable telemetry specs, and pre-filled reservation triggers.
- **Orbital-07 Exploded Schematic:** Interactive 4-layer SVG breakdown (`Crew Command Capsule`, `Pressurized Docking Ring`, `Ceramic Thermal Shield`, `Methalox Propulsion Core`) with an accessible `0%–100%` range scrubber, `Assembled`/`Exploded` controls, and live specification readout.
- **Perforated Expedition Boarding Passes:** Three ticket tiers (`SUBORBITAL HOP`, `ORBITAL-07 STANDARD`, `LUNAR FLYBY`) with semicircular notches, monospace barcodes, and a `TEAR TO RESERVE ↗` detach micro-animation.
- **Native `<dialog>` Reservation Flow:** Full-featured booking modal with backdrop blur, focus restoration, native constraint validation + `:has(:invalid)` states, simulated manifest verification, `aria-live="polite"` feedback, and a copyable/printable boarding pass confirmation (`ORB-2027-XXX`).
- **Accessibility & Motion:** WCAG 2.2 AA contrast, semantic landmarks, skip-to-content link, `44×44px` minimum touch targets, `focus-visible` outlines, and full `@media (prefers-reduced-motion: reduce)` support.

---

## Local Development

```bash
git clone https://github.com/iyadlahmer/orbit-infinity.git
cd orbit-infinity
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

### Scripts

```bash
npm run dev     # Start local dev server
npm run build   # Create production build
npm run start   # Run production server
npm run lint    # Run ESLint
npx tsc --noEmit # Strict TypeScript type-check
```
