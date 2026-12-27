# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary users are Seiko watch modders and independent horological builders assembling custom watches around Seiko TMI NH34 GMT, NH35, and NH38 movements. They browse component stores with callipers and case specifications in mind: they need immediate verification of dial diameter (28.5 mm), centre pinion clearance (2.80 mm for NH34 GMT hand stacks), date-aperture presence (no-date), finish tones, and hand-set fitment before committing to a build component.

## Product Purpose

27700 Studio is a London-based micro-brand storefront selling precision-engraved 28.5 mm British National Grid topographic city-map watch dials and matched hand-set bundles. The storefront lets builders inspect finish options, verify movement compatibility interactively before ordering, and place small-batch pre-orders / made-to-order purchases for Edition 01/50 (London). Success means builders can confirm fitment and material character without ambiguity and convert directly into pre-orders for standalone dials (£39.99) or matched hand-set bundles (£54.99).

## Positioning

Every 27700 Studio dial is cut from true British National Grid (EPSG:27700) vector cartography centred on London's River Thames S-bend, prepared through a QGIS and Inkscape circular-clip pipeline at a 0.08 mm minimum engraved line rule, deep-etched with dark navy waterway lacquer, and kept sterile across the upper dial with no top logo—only micro-etched coordinates above 6 o'clock. Competitor generic map dials rely on distorted raster transfers, date-window cutouts that break the map, or crowded upper-dial branding.

## Operating Context

Builders evaluate dials across desktop and mobile browsers alongside movement spec sheets, case dimensions, and crystal clearance notes. The store runs on Shopify Online Store 2.0 synced via GitHub (`AdLgames/27` -> `main`), where Shopify Admin theme/code editor saves commit back to the connected branch. Edition 01/50 operates as a small-batch pre-order / made-to-order release while final production photography and alloy verification precede batch fabrication.

## Capabilities and Constraints

- **Storefront capabilities:** Interactive 3D WebGL watch dial studio (`sections/watch-studio-hero.liquid` + `assets/watch-studio.js`) with automatic 2D high-DPI canvas fallback, live finish switching (Brushed Brass, Brushed Copper, Brushed Silver Steel), live movement switching (NH35/NH38 no-date vs NH34 GMT hand stack), live Super-LumiNova night illumination preview, slide-over AJAX bag drawer (`assets/theme.js`), technical specification matrix, FAQ with `FAQPage` JSON-LD, and shopping-agent discovery endpoints (`templates/agents.md.liquid`, `templates/llms.txt.liquid`, `templates/llms-full.txt.liquid`).
- **Confirmed pricing & catalogue:** Standalone 28.5 mm London dial (£39.99 GBP) in Brushed Brass, Brushed Copper, and Brushed Silver Steel; Dial & Matched Hand Set Bundle (£54.99 GBP) adding matched dauphine hour, minute, navy-tipped seconds hands, and a GMT hand on NH34 builds.
- **Terminology & language:** British English throughout (`centred`, `catalogue`, `colour`, `fibre-laser`, `organisation`, `specialising`). Use one consistent term per concept across navigation, URL slugs, and breadcrumbs: `Home`, `Studio`, `Catalogue`, `Cartography`, `Specifications`, `FAQ`. Refer directly to watch dials, bundles, and the catalogue—never "pieces" or "presale archive".
- **Technical constraints:** Standard Shopify OS 2.0 root folder layout (`assets/`, `config/`, `layout/`, `locales/`, `sections/`, `snippets/`, `templates/`). Keep `{{ content_for_header }}` inside `<head>` after critical CSS/preloads with no `Shopify.*` inline JS above it; keep `{{ content_for_layout }}` inside `<main id="MainContent">`; restricted Liquid endpoints (`agents.md.liquid`, `llms.txt.liquid`, `llms-full.txt.liquid`) may reference only `agents` and `request`; use Shopify's `structured_data` filter without duplicating Product JSON-LD; define either `theme_support_url` or `theme_support_email` in `config/settings_schema.json`, never both.
- **Storefront hygiene:** Never expose admin, draft, or developer instructions on customer-facing surfaces (no "Publish draft listings", "Upload macro photo in admin", "Draft mockup", or internal tooling jargon).
- **Explicitly undecided facts:** Final confirmed Silver Steel production alloy specification, final Super-LumiNova compound grade, production lead-time/dispatch dates, and future city editions beyond Edition 01/50 (London).

## Brand Commitments

- **Name & provenance:** 27700 Studio — London watch dial studio named after EPSG:27700 (British National Grid).
- **Brand mark:** Monochrome geometric `27` / `700` watchmaker seal (`snippets/seal-badge.liquid`).
- **Voice:** Matter-of-fact British cartographic watchmaking authority—precise, restrained, and free of generic luxury clichés. Never repeat `EPSG:27700` or `EDITION 01/50` across every chrome band (announcement bar, header, hero, concierge bar, footer); state each only where it carries substantive meaning.
- **Binding aesthetic constraints (recorded verbatim for visual work):** Warm map-paper cartography direction; no generic luxury thin-serif + wide-tracked uppercase grey monospace clichés; single clean neo-grotesque sans for UI/navigation with monospace reserved for technical metadata/coordinates/SKUs.

## Evidence on Hand

- **Live theme source & copy:** `layout/theme.liquid`, `sections/*.liquid`, `snippets/*.liquid`, `templates/*.json`, `locales/en.default.json`, `config/settings_schema.json`, `config/settings_data.json`.
- **Interactive dial renderer:** `assets/watch-studio.js` (procedural 2048 px dial maps for Brushed Brass, Brushed Copper, and Brushed Silver Steel with live NH34/NH35/NH38 hand geometry and lume simulation).
- **Vector seal & dial proofs:** `snippets/seal-badge.liquid` and inline SVG dial vector proofs in `snippets/product-card.liquid`, `sections/featured-collection.liquid`, and `sections/main-product.liquid`.
- **Confirmed technical specs:** 28.5 mm diameter, 0.08 mm minimum engraved line rule, 2.80 mm centre pinion bore, no date aperture, sterile upper dial, Seiko TMI NH34 GMT / NH35 / NH38 fitment, Edition 01/50 pricing (£39.99 / £54.99 GBP).
- **Absences not to fabricate:** Studio macro product photographs (not yet shot), customer reviews or testimonials, third-party press quotes, wrist-shot photography, confirmed batch dispatch dates, and confirmed Silver Steel final alloy / lume grade certifications.

## Product Principles

1. **Specification before spectacle:** Every builder question—diameter, pinion bore, movement stack, finish, date aperture—must be legible within seconds, never buried under marketing filler.
2. **Authentic cartographic craft:** Ground claims in the real EPSG:27700 vector pipeline, 0.08 mm engraving tolerance, and London River Thames geometry rather than generic luxury tropes.
3. **Zero back-office leakage:** Pre-order, empty-catalogue, and pre-photography states must read as intentional studio communication, never admin placeholders or developer instructions.
4. **One vocabulary everywhere:** Keep British English and identical labels across navigation, anchors, URL slugs, breadcrumbs, and structured data so builders never second-guess where they are.

## Accessibility & Inclusion

- Semantic landmarks (`<header>`, `<nav>`, `<main id="MainContent">`, `<footer>`), skip-to-content link, keyboard-accessible focus states (`:focus-visible`), accessible dialog/button ARIA attributes on the bag drawer and studio controls, and `prefers-reduced-motion: reduce` support (disabling transitions and auto-rotation in the 3D Watch Studio).
- Mobile-first legibility checks on header marks, wrapping breadcrumbs, and empty-state panels down to narrow phone viewports (360–420 px).
