# 27700 Studio — Theme Rules

Coding-agent context and brand rules for maintaining the 27700 Studio Shopify Online Store 2.0 theme. Note: this file is repository documentation and is NOT served on the storefront. The public shopping-agent endpoint lives at `templates/agents.md.liquid`.

For design, technical SEO, structured data, and AI Search (GEO/AEO) execution order, rules of precedence, and required finding format, follow **`AI_SEO_PLAYBOOK.md`** at the repository root.

## Copy & Brand Rules
- Use British English throughout ("centred", "catalogue", "colour", "fibre-laser", "specialising", "organisation").
- Never leak admin/developer instructions onto the storefront (e.g. "Publish draft listings", "Upload macro photo in admin", "Draft mockup", "Publish draft", or internal tooling/schema jargon).
- Avoid generic luxury filler ("pieces", "presale archive", repeated middots `·`). Refer directly to watch dials, bundles, and the catalogue.
- Keep nav label, URL slug, and breadcrumb terminology consistent (use one consistent term per concept across navigation, anchors/URLs, and breadcrumbs: `Home`, `Studio`, `Catalogue`, `Cartography`, `Specifications`, `FAQ`, `Contact`).

## Visual Direction
- Do NOT pair thin serifs with wide-tracked uppercase grey monospace labels.
- Use a single clean neo-grotesque sans for UI, navigation, headings, and body copy; reserve monospace strictly for technical metadata, coordinates, dimensions, document references, and SKUs.
- Break up pure `#FFFFFF` with a restrained cartographic palette (warm map parchment `#F7F5F0` page canvas, warm survey stone `#EFECE4` header/footer/alternate bands, off-white map sheet `#FCFBF8` cards, ink charcoal `#181A1B`, muted slate `#55595E`, survey hairline `#D8D3C8`, waterway navy `#0E2238`, brushed brass `#B59451`, brushed copper `#A66341`).
- Do not repeat `EPSG:27700` or `EDITION 01/50` in the announcement bar, header, hero, concierge bar, and footer. State each only where it carries substantive meaning.

## Engineering Guardrails
- **Staging branch rule:** Run all edits on a staging branch (e.g. `redesign`), never directly on `main`. Preview every batch inside Shopify Admin before merging.
- Keep Liquid, JSON schema, and CSS edits minimal and scoped to the request.
- Check mobile viewport sizing on header marks, breadcrumbs, and empty states.
- Keep `{{ content_for_header }}` inside `<head>` AFTER critical CSS/preloads and NEVER place `Shopify.*` inline JS above it.
- Keep `{{ content_for_layout }}` inside `<main id="MainContent">`.
- `templates/agents.md.liquid`, `templates/llms.txt.liquid`, and `templates/llms-full.txt.liquid` render in a restricted Liquid context: ONLY `agents` and `request` are available. Never reference `shop`, `collections`, `products`, `articles`, or `linklists` there, and never embed private emails or phone numbers.
- Avoid unsupported root directories or extra files outside Shopify's theme structure (other than `.agents/` for workspace agent skills, repo docs `AGENTS.md`/`AI_SEO_PLAYBOOK.md`/`DESIGN.md`/`PRODUCT.md`, and `.shopifyignore`, which Shopify's GitHub theme sync ignores).
- Use `structured_data` filter for Product / ProductGroup / Article JSON-LD (`product | structured_data`, `article | structured_data`). Do not duplicate `Product` schema manually.
- In `config/settings_schema.json`, `theme_info` must define either `theme_support_url` OR `theme_support_email`, never both.
- All images must use `image_url` + responsive `widths`/`sizes` and explicit dimensions to protect CLS.

## Architecture
- Standard Shopify Online Store 2.0 layout (`layout/theme.liquid`) with section groups (`sections/header-group.json`, `sections/footer-group.json`) and JSON templates (`templates/*.json`).
- Centrepiece homepage experience: `sections/watch-studio-hero.liquid` + `assets/watch-studio.js` renders an interactive Three.js 3D WebGL watch studio with 2048px procedural PBR canvas textures (River Thames S-bend London map, brushed brass/copper/silver-steel finishes, live NH35/NH38 vs NH34 GMT hand switching, live Super-LumiNova lume preview) and an automatic 2D high-DPI canvas fallback.
- Styling: single CSS design system in `assets/base.css`, driven by CSS custom properties from `config/settings_schema.json`.
- Storefront JS: vanilla ES module `assets/theme.js` (AJAX slide-over cart drawer, mobile menu, variant switching, concierge bar integration).
