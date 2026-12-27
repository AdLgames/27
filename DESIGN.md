# DESIGN.md — 27700 Studio Visual System

Restrained British cartographic watchmaking aesthetic engineered for 28.5 mm British National Grid (EPSG:27700) topographic map watch dials.

## Palette
- Page canvas (warm map parchment): `#F7F5F0`
- Header, footer & subtle band elevation (survey stone): `#EFECE4`
- Elevated card & panel surface (map sheet): `#FCFBF8`
- Primary ink: `#181A1B`
- Secondary ink (muted slate): `#55595E`
- Survey hairline rule: `#D8D3C8` (strong border `#181A1B`)
- Waterway navy accent: `#0E2238` (River Thames lacquer)
- Brushed Brass accent: `#B59451`
- Brushed Copper accent: `#A66341`
- Silver Steel tone: `#B9BDC2`
- Super-LumiNova glow (dark preview mode only): `#9BF6E2`

## Typography
- Headings, UI, navigation & body copy: single clean neo-grotesque sans (`system_ui_n4` / `"Helvetica Neue", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif`) — zero download delay, zero CLS.
- Headings: medium-semibold (`500`–`600`) with tight negative tracking (`-0.025em`). Do NOT use thin serifs.
- Technical metadata, coordinates, dimensions, document references & SKUs only: `mono` (system monospace stack) with restrained tracking (`0.03em`) and tabular numerals. Never use wide-tracked uppercase grey monospace for UI labels, navigation, or buttons.

## Component Language
- Buttons: sharp `0px` border radius, `1px solid #181A1B` outlined and solid states in clean neo-grotesque sans, transitioning to waterway navy `#0E2238` on solid hover.
- Seal Badge: monochrome geometric `27` watchmaker seal (`snippets/seal-badge.liquid`) set in neo-grotesque sans.
- Watch Studio Hero: gallery split pairing the rotating 3D dial canvas (warm stone ground `#EAE6DC` by default, deep charcoal `#070C14` when Lume Preview is toggled) with tactile alloy, movement, and illumination controls.
- Empty States: bordered `#FCFBF8` panel with clear customer-facing guidance and a direct return action, sized for mobile viewports.
- Floating Concierge Bar: fixed bottom bar (`rgba(252, 251, 248, 0.94)` with hairline border and blur) linking Studio, Catalogue, Specifications, FAQ, Lume toggle, and Bag drawer trigger.
- Motion: restrained horological pacing; respect `prefers-reduced-motion: reduce`.
