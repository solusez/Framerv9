# Phase 1 — Framer Template Reconstruction

This version reconstructs the **Lumier** template (https://lumier.framer.website/)
directly from the exported Framer "Pure" code: the bundled Framer runtime
(`_framer-runtime.js`) + `framer-motion` + the exported section components.
The goal is a render **identical to the published Framer site**.

## Stack
- Vite + React 18 + `framer-motion` (+ `@motionone/dom` used by the export)
- The exported components live untouched in `src/framer/`
- `src/App.tsx` composes the page in the published order and wires responsive variants

## Page composition (`src/App.tsx`)
Navbar (`Content`) → Hero → About (stats) → Saving Cards → Recent Products →
Compare Skin → Reels → Testimonials → FAQ → CTA + Footer (`CtaCompletPure`).

Each section is rendered through `ResponsiveWrapper` (Phone < 810 ≤ Tablet < 1200 ≤ Desktop)
and isolated in a `LayoutIsland` (prevents `layoutId` collisions across components).

## Runtime gaps repaired
The "Design to AI" export bundles the runtime but strips the animation/CMS
orchestration. These gaps are repaired without modifying the exported components
(see `src/framer/utils/FramerFixes.tsx`, `FramerEffects.tsx`, and `src/styles/globals.css`):

1. **CMS products** — `RecentProductsPure` is bound to a Framer Collection whose
   data was not exported (it ships an empty `__FRAMER_CMS_DATA__` stub). The stub
   is populated with the 6 published products (name / type / price / image).
2. **Collapsed hero** — the Hero root uses `height:auto` over an absolutely
   positioned child and collapsed to 0. `FramerFixes` measures the real content
   height and pins the root (re-checked on resize).
3. **Frozen marquees** — Framer's Ticker RAF loop is stripped, so the stat /
   saving-card / testimonial rows froze off-screen. `FramerFixes` neutralizes the
   stuck per-item transforms and drives each track with a seamless WAAPI marquee.
4. **Stuck appear/reveal states** — elements the no-op `withFX` left at
   `opacity:0` are forced visible; scroll reveals are re-implemented (CSS + IO)
   with a hard fallback so nothing can stay hidden.
5. **Loop animations** — the float / slow-zoom loops are re-implemented via WAAPI.
6. **CTA/footer** — the section's black frame background used an unexported
   CSS variable (`--123oimf`, fallback `rgb(0,0,0)`); it is defined globally, the
   fixed-width export is centered in a full-bleed black band, and the footer nav
   links (exported as black) are restored to white as on the published site.
7. **Header** — floated over the hero as a centered glassy pill (was in-flow).

## Run
```bash
npm install
npm run dev     # http://localhost:5173
npm run build
```
