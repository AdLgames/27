---
name: 27700 Studio
description: Warm map-paper British cartographic watchmaking design system for 28.5 mm topographic watch dials
colors:
  thames-navy: "#0E2238"
  navy-ink-on-dark: "#F7F5F0"
  brushed-brass: "#B59451"
  brushed-copper: "#A66341"
  silver-steel: "#C2C6CC"
  map-parchment: "#F7F5F0"
  survey-stone: "#EFECE4"
  studio-stage: "#EAE6DC"
  map-sheet: "#FCFBF8"
  cartographic-ink: "#181A1B"
  muted-slate: "#55595E"
  survey-hairline: "#D8D3C8"
  lume-night-ground: "#070C14"
  lume-night-border: "#1B293C"
  lume-night-meta: "#8AA1BD"
  lume-glow: "#7BF5DF"
typography:
  display:
    fontFamily: '"Helvetica Neue", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif'
    fontSize: "clamp(2.05rem, 3.5vw, 3.05rem)"
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: "-0.028em"
  headline:
    fontFamily: '"Helvetica Neue", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif'
    fontSize: "clamp(1.85rem, 3.1vw, 2.65rem)"
    fontWeight: 500
    lineHeight: 1.12
    letterSpacing: "-0.025em"
  title:
    fontFamily: '"Helvetica Neue", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif'
    fontSize: "1.2rem"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "-0.015em"
  body:
    fontFamily: '"Helvetica Neue", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif'
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  eyebrow:
    fontFamily: '"Helvetica Neue", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif'
    fontSize: "0.8rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0.02em"
  ui-control:
    fontFamily: '"Helvetica Neue", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif'
    fontSize: "0.88rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.01em"
  mono-meta:
    fontFamily: '"SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace'
    fontSize: "0.76rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.03em"
    fontFeature: '"tnum"'
  price:
    fontFamily: '"SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace'
    fontSize: "1.08rem"
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: "0em"
    fontFeature: '"tnum"'
rounded:
  none: "0px"
  dot: "50%"
spacing:
  xs: "8px"
  sm: "12px"
  md: "20px"
  lg: "28px"
  xl: "56px"
  band: "80px"
components:
  button-solid:
    backgroundColor: "{colors.cartographic-ink}"
    textColor: "{colors.navy-ink-on-dark}"
    typography: "{typography.ui-control}"
    rounded: "{rounded.none}"
    padding: "12px 22px"
  button-solid-hover:
    backgroundColor: "{colors.thames-navy}"
    textColor: "{colors.navy-ink-on-dark}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.cartographic-ink}"
    typography: "{typography.ui-control}"
    rounded: "{rounded.none}"
    padding: "12px 22px"
  button-outline-hover:
    backgroundColor: "{colors.cartographic-ink}"
    textColor: "{colors.navy-ink-on-dark}"
  studio-chip:
    backgroundColor: "{colors.map-sheet}"
    textColor: "{colors.cartographic-ink}"
    rounded: "{rounded.none}"
    padding: "9px 14px"
  studio-chip-active:
    backgroundColor: "{colors.cartographic-ink}"
    textColor: "{colors.navy-ink-on-dark}"
  product-card:
    backgroundColor: "{colors.map-sheet}"
    textColor: "{colors.cartographic-ink}"
    rounded: "{rounded.none}"
    padding: "20px"
  empty-state:
    backgroundColor: "{colors.map-sheet}"
    textColor: "{colors.cartographic-ink}"
    rounded: "{rounded.none}"
    padding: "40px 32px"
  input-field:
    backgroundColor: "{colors.map-sheet}"
    textColor: "{colors.cartographic-ink}"
    rounded: "{rounded.none}"
    padding: "11px 14px"
  announcement-bar:
    backgroundColor: "{colors.thames-navy}"
    textColor: "{colors.navy-ink-on-dark}"
    padding: "9px 0"
  site-header:
    backgroundColor: "{colors.survey-stone}"
    textColor: "{colors.cartographic-ink}"
    height: "68px"
  concierge-bar:
    backgroundColor: "rgba(252, 251, 248, 0.94)"
    textColor: "{colors.cartographic-ink}"
    rounded: "{rounded.none}"
    padding: "10px 18px"
---

# Design System: 27700 Studio

## Overview

**Creative North Star: "The Ordnance Survey Instrument Sheet"**

27700 Studio translates the discipline of a British Ordnance Survey map sheet and a watchmaker's technical drawing into a calm, warm-paper storefront. Instead of sterile gallery white or decorative heritage ornament, every surface behaves like physical paper stock—warm map parchment grounds, deeper survey-stone architectural bands, and crisp off-white map sheets separated by fine 1px cartographic gridlines. The dial itself carries the texture and craft; the surrounding interface stays quiet, exact, and immediately scannable by builders checking tolerances.

This system explicitly rejects generic watch-industry luxury clichés. Thin display serifs paired with wide-tracked uppercase grey monospace labels are banned, as are pure `#FFFFFF` page canvases, ornamental middot chains (`·`), and repeated provenance stamps across every chrome band. One clean neo-grotesque sans carries all headings, navigation, labels, and controls, while monospace is withheld strictly for coordinates, dimensions, document references, SKUs, and tabular prices so technical telemetry reads as genuine instrument data rather than aesthetic wallpaper.

**Key Characteristics:**
- Warm map-paper tonal layering (`#F7F5F0` parchment, `#EFECE4` survey stone, `#FCFBF8` map sheet) with zero pure-white backgrounds.
- Single neo-grotesque sans voice across headings, navigation, eyebrows, and buttons; monospace strictly for telemetry and numerals.
- Sharp `0px` architectural geometry, 1px hairline survey rules, and restrained British horological pacing.
- Deep Thames navy lacquer (`#0E2238`) as the sole structural accent, paired with genuine metallic alloy cues (Brushed Brass, Brushed Copper, Silver Steel).

## Colors

A restrained British cartographic palette built from unbleached survey paper, charcoal drafting ink, River Thames lacquer navy, and raw watch-dial alloys.

### Primary
- **Thames Navy** (`#0E2238`): Structural brand accent for the announcement bar, section eyebrows, solid button hover fill, focus rings, concierge indicator dot, and the engraved waterway lacquer on dial proofs.
- **Navy Ink on Dark** (`#F7F5F0`): Warm parchment ink used for text over Thames Navy and Cartographic Ink surfaces so dark fills stay integrated with the paper canvas.

### Secondary
- **Brushed Brass** (`#B59451`): Dial alloy swatch and procedural 3D PBR metallic tone; reserved for dial finish indicators and map artwork, never generic UI chrome.
- **Brushed Copper** (`#A66341`): Dial alloy swatch and procedural 3D PBR metallic tone.
- **Silver Steel** (`#C2C6CC`): Neutral alloy swatch and daylight lume indicator dot.

### Neutral
- **Map Parchment** (`#F7F5F0`): Primary page canvas (`--color-bg`), breaking up stark digital white across all templates.
- **Survey Stone** (`#EFECE4`): Header surface (`--color-header-bg`), footer surface, and subtle alternating content bands (`--color-surface`).
- **Studio Stage** (`#EAE6DC`): Recessed ground behind the 3D Watch Studio canvas, product-card media frames, and SVG dial vector proofs so metallic dials separate cleanly from the page.
- **Map Sheet** (`#FCFBF8`): Elevated off-white card, form input, bag drawer, empty-state panel, and story-pillar surface (`--color-card`).
- **Cartographic Ink** (`#181A1B`): Primary ink for headings, body copy, strong table rules, active chips, and solid buttons (`--color-ink`).
- **Muted Slate** (`#55595E`): Secondary prose, captions, breadcrumbs, and technical metadata (`--color-muted`), maintaining comfortable AA contrast on all three warm paper grounds.
- **Survey Hairline** (`#D8D3C8`): Fine 1px structural rules, section dividers, card borders, and form inputs (`--color-border`).

### Lume Mode
- **Lume Night Ground** (`#070C14`), **Lume Night Border** (`#1B293C`), **Lume Night Meta** (`#8AA1BD`), and **Lume Glow** (`#7BF5DF`): Scoped exclusively to the Watch Studio stage and concierge indicator when `html[data-lume="night"]` is toggled to simulate Super-LumiNova luminescence.

### Named Rules
**The Zero-Sterile-White Rule.** Never set page, card, drawer, input, or modal backgrounds to pure `#FFFFFF`; step exclusively across Map Parchment (`#F7F5F0`), Survey Stone (`#EFECE4`), Studio Stage (`#EAE6DC`), and Map Sheet (`#FCFBF8`). Audit test: a search for `#FFF` or `#FFFFFF` in `assets/base.css` and `config/settings_data.json` returns zero matches.

**The Single Accent Rule.** Reserve Thames Navy (`#0E2238`) for structural anchors (announcement bar, eyebrows, focus rings, solid-button hover) and keep alloy colours (`#B59451`, `#A66341`, `#C2C6CC`) strictly on product swatches and dial renderings.

## Typography

**Display & UI/Body Font:** Single neo-grotesque system stack (`"Helvetica Neue", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif`) via Shopify's zero-CLS `system_ui_n4` picker. Crisp medium weights (`500`–`600`) with tight negative tracking give headings survey-plate authority without serif ornament or web-font layout shift.

**Technical Metadata Font:** System monospace stack (`"SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace`) with tabular numerals (`font-variant-numeric: tabular-nums`) and restrained tracking (`0.03em`), strictly quarantined to instrument readouts.

### Hierarchy
- **Display** (`500`, `clamp(2.05rem, 3.5vw, 3.05rem)`, `1.08` line-height, `-0.028em` tracking): Homepage Watch Studio hero headline (`.watch-studio__title`).
- **Headline** (`500`, `clamp(1.85rem, 3.1vw, 2.65rem)`, `1.12` line-height, `-0.025em` tracking): Section titles and product/collection/page `<h1>` headings (`.section-title`, `.product-detail__title`).
- **Title** (`500`, `1.08rem`–`1.2rem`, `1.3` line-height, `-0.015em` tracking): Card headings, craft pillar titles, FAQ summaries, empty-state titles, and bag line items.
- **Body** (`400`, `15px` base, `1.6` line-height, `48ch`–`62ch` max measure on prose blocks): Editorial descriptions, FAQ answers, and product copy.
- **Eyebrow** (`600`, `0.8rem`, `0.02em` tracking, sentence case in Thames Navy): Section kickers and studio control headings (`.eyebrow`).
- **UI Control** (`500`, `0.82rem`–`0.88rem`, `0.01em` tracking, sentence case): Primary navigation links, header actions, buttons, studio chips, breadcrumbs, and concierge links.
- **Mono Meta & Price** (`400`, `0.76rem` metadata / `1.08rem` price display, `0.03em` tracking, tabular numerals): Coordinates (`51.5074° N, 0.1278° W`), dimensions (`28.5 mm`), document codes (`REF 27700-LON01`), SKUs, variant counts, and prices.

### Named Rules
**The No-Serif-Plus-Mono-Cliché Rule.** Never pair thin serif headings with wide-tracked uppercase grey monospace labels. All navigation, eyebrows, buttons, chips, breadcrumbs, and table parameter names use the neo-grotesque sans font in normal or sentence case.

**The Telemetry Quarantine Rule.** Use `.mono-meta` only for coordinates, physical dimensions, SKUs, dates, document references, pagination numbers, and tabular prices—never for sentences, buttons, or navigation items.

## Layout

Content sits inside a `1320px` max-width container (`.container`, `28px` horizontal padding on desktop, `18px` below `750px`, `16px` below `421px`), with long-form pages, cart, blog, and 404 views constrained to an `820px` reading container (`.container--narrow`). Sections alternate calmly between Map Parchment (`#F7F5F0`) and Survey Stone (`.section-band--subtle`, `#EFECE4`) separated by full-width 1px hairline borders, with `80px` vertical band padding on desktop and `52px` on mobile.

- **Watch Studio Split:** `minmax(0, 1.2fr) minmax(320px, 0.8fr)` with `56px` gap on desktop, collapsing to a single column (`36px` gap) at `1099px`.
- **Catalogue Grid:** 4 equal columns (`repeat(4, minmax(0, 1fr))`, `24px` gap) on desktop, 2 columns at `1099px`, and 1 column at `749px`.
- **Editorial & Detail Splits:** Cartography Story (`0.9fr 1.1fr`), FAQ (`0.8fr 1.2fr`), Product Detail (`1.1fr 0.9fr`), and Footer (`1.4fr 0.8fr 0.8fr`), collapsing cleanly across `1099px` and `749px`.
- **Breakpoints:** Tablet/narrow desktop `1099px`, mobile `749px`, compact phone `420px` (hiding header subtitle and concierge brand label to preserve generous breathing room around the seal mark and bag trigger).
- **Bottom Clearance:** `body` reserves `84px` bottom padding so the fixed floating concierge bar never obscures footer links.

## Elevation & Depth

27700 Studio uses **tonal paper layering and 1px hairline rules** rather than drop shadows. Surface hierarchy moves smoothly from recessed Studio Stage (`#EAE6DC`) -> Survey Stone bands (`#EFECE4`) -> Map Parchment page (`#F7F5F0`) -> Map Sheet cards and panels (`#FCFBF8`), anchored by `1px solid #D8D3C8` borders and `1px solid #181A1B` primary structural rules.

### Shadow Vocabulary
- **Floating Concierge Ambient Lift:** `0 12px 32px rgba(14, 34, 56, 0.08)` paired with `backdrop-filter: blur(12px)` and `1px solid #181A1B` — used **only** on `.concierge-bar` so the fixed viewport bar separates subtly over scrolling content.
- **Drawer Backdrop Scrim:** `rgba(24, 26, 27, 0.35)` overlay behind the slide-over bag drawer (`.cart-drawer__backdrop`), with a sharp `1px solid #181A1B` left edge and no drop shadow.
- **Lume Night Glow:** `0 0 8px #7BF5DF` — used strictly on `.lume-indicator` when night lume mode is active.

### Named Rules
**The Flat-Sheet Rule.** Never apply drop shadows to product cards, story pillars, empty states, buttons, or form controls. Establish separation exclusively through the four warm paper tones and 1px survey borders.

## Shapes

All interactive controls, cards, media frames, drawers, inputs, and badges use a strict **`0px` border radius** (`--radius: 0px`), echoing architectural draughting sheets and precision-milled tolerances. The only curved geometry permitted on the storefront is:
- The circular watch dial, seal badge (`snippets/seal-badge.liquid`), and vector dial proofs—which represent physical 28.5 mm circular watch components.
- The `7px` circular `.lume-indicator` status dot (`border-radius: 50%`) inside the concierge bar.

Borders step intentionally between `1px solid #D8D3C8` (resting containers, secondary chips, table rows, inputs) and `1px solid #181A1B` (buttons, active chips, table header rules, concierge bar, drawer edge). Focus outlines use `2px solid #0E2238` with `2px` offset (`:focus-visible`).

## Components

- **Buttons (`.btn`, `.btn--solid`, `.btn--outline`):** Sharp architectural actions with immediate contrast inversion. `0px` radius, `1px solid #181A1B`, `12px 22px` padding, `0.88rem` medium sans (`500`). Solid fills Cartographic Ink (`#181A1B`) with Navy Ink on Dark (`#F7F5F0`) text and transitions to Thames Navy (`#0E2238`) on hover; outline stays transparent and inverts to Cartographic Ink on hover. Disabled state drops to `0.4` opacity with `not-allowed` cursor.
- **Studio Controls & Chips (`.studio-chip`):** Tactile segmented selector buttons for alloy finish, movement fitment, and illumination. `0px` radius, Map Sheet (`#FCFBF8`) fill, `1px solid #D8D3C8` border, `9px 14px` padding, `0.84rem` medium sans, optional `10px × 10px` square alloy swatch. Hover darkens border to `#181A1B`; `.is-active` fills `#181A1B` with `#F7F5F0` text.
- **Product Cards (`.product-card`):** Clean catalogue tiles with square `1:1` media above structured metadata. Map Sheet (`#FCFBF8`) background, `1px solid #D8D3C8` border, `0px` radius, Studio Stage (`#EAE6DC`) media ground with `scale(1.03)` image hover, `20px` metadata padding, Thames Navy eyebrow, `1.08rem` medium title, tabular mono price + option count row, and full-width outline CTA.
- **Empty States (`.empty-state`):** Intentional studio holding panels for empty collections, collections list, search, bag, and blog views. Map Sheet (`#FCFBF8`) surface, `1px solid #D8D3C8` border, `40px 32px` desktop padding (`28px 20px` mobile, full-width CTA button), max-width `600px`.
- **Inputs & Selects (`.text-input`, `.select-input`):** Crisp drafting-form fields. Map Sheet (`#FCFBF8`) fill, `1px solid #D8D3C8` border, `0px` radius, `11px 14px` padding, inheriting body sans; `:focus-visible` shows `2px solid #0E2238` outline.
- **Header, Navigation & Breadcrumbs (`.site-header`, `.site-nav`, `.breadcrumbs`):** Sticky `68px` Survey Stone (`#EFECE4`) bar (`60px` on mobile with `28px` seal badge and truncated/hidden subtitle below `420px`) with `0.88rem` medium sans links (`Studio`, `Catalogue`, `Cartography`, `Specifications`, `FAQ`), bottom-border active/hover underline, and wrapping `0.84rem` sans breadcrumbs (`Home / Catalogue / ...`) with `.breadcrumbs__current` in Cartographic Ink.
- **Announcement Bar (`.announcement-bar`):** Full-width Thames Navy (`#0E2238`) banner with `9px` vertical padding and `0.8rem` medium warm-parchment sans text—never wide-tracked uppercase mono or middot chains.
- **Floating Concierge Bar (`.concierge-bar`):** Translucent Map Sheet (`rgba(252, 251, 248, 0.94)`) bottom dock with `12px` blur, `1px solid #181A1B` border, `0 12px 32px rgba(14, 34, 56, 0.08)` ambient lift, Thames Navy square dot, studio label, anchor links (hidden below `750px`), Lume toggle, and solid Bag trigger.
- **Slide-Over Bag Drawer (`.cart-drawer`):** Full-height `min(440px, 100vw)` Map Sheet (`#FCFBF8`) right panel with `1px solid #181A1B` left rule, `26px × 26px` square mono quantity buttons, tabular subtotal, and full-width solid checkout + outline bag links.
- **Seal Badge (`snippets/seal-badge.liquid`):** Monochrome geometric `27` / `700` circular watchmaker seal rendered with `currentColor`, set in neo-grotesque sans (`600` weight) with dashed inner survey ring and four cardinal ticks.
- **3D Watch Studio Hero (`sections/watch-studio-hero.liquid` + `assets/watch-studio.js`):** Square `1:1` Studio Stage (`#EAE6DC` daylight / `#070C14` night lume) hosting the interactive Three.js 3D dial with 2D high-DPI canvas fallback and corner `.mono-meta` coordinate and pinion readouts (`flex-wrap` below `750px`).

## Do's and Don'ts

### Do:
- **Do** use British English throughout all customer-facing copy, schema labels, and technical reference templates (`centred`, `catalogue`, `colour`, `fibre-laser`, `specialising`, `organisation`).
- **Do** keep navigation labels, anchor slugs, and breadcrumb trails identical (`Home`, `Studio`, `Catalogue`, `Cartography`, `Specifications`, `FAQ`).
- **Do** step surfaces across Map Parchment (`#F7F5F0`), Survey Stone (`#EFECE4`), Studio Stage (`#EAE6DC`), and Map Sheet (`#FCFBF8`) with `1px solid #D8D3C8` borders.
- **Do** reserve `.mono-meta` (`var(--font-mono)`) strictly for coordinates, dimensions, SKUs, document codes, dates, and tabular prices.
- **Do** verify mobile viewport fit at `749px` and `420px` whenever changing header marks, breadcrumbs, HUD overlays, or `.empty-state` panels.
- **Do** respect `prefers-reduced-motion: reduce` across CSS transitions and 3D Watch Studio auto-rotation.

### Don't:
- **Don't** pair thin serifs with wide-tracked uppercase grey monospace labels anywhere in the theme.
- **Don't** use pure `#FFFFFF` as a page, card, input, or drawer surface.
- **Don't** repeat `EPSG:27700` or `EDITION 01/50` across the announcement bar, header subtitle, concierge bar, 404 page, and footer; state each only where it carries substantive meaning.
- **Don't** leak admin, draft, or developer instructions onto the storefront (`Publish draft listings`, `UPLOAD MACRO PHOTO IN ADMIN`, `DRAFT MOCKUP`, `Draft preview`, or internal tooling terms).
- **Don't** use generic luxury filler (`pieces`, `presale archive`) or middot chains (`·` / `&middot;`) as decorative separators.
- **Don't** add rounded corners (`border-radius > 0`) or drop shadows to cards, buttons, chips, or inputs.
