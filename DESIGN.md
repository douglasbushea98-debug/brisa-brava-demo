# Design Direction: Brisa Brava Coffee Roasters

## Concept: "Sun-bleached Calle Ocho Print Shop"

Vintage Cuban coffee-bag labels, cigar-box typography, hand-painted ventanita signage, and risograph-print texture. The site should feel like walking past a Little Havana storefront — warm, lived-in, slightly imperfect on purpose.

## Palette

| Role | Color | Hex |
|------|-------|-----|
| Paper / Background | Cane Sugar Cream | `#F5EDDF` |
| Ink / Primary Text | Espresso Brown | `#2C1810` |
| Accent 1 | Tomato Coral | `#D94F30` |
| Accent 2 | Faded Miami Teal | `#3A8C7E` |
| Accent 3 | Mango Gold | `#E8A838` |
| Muted | Café con Leche | `#C4A882` |
| Dark surface | Roast Black | `#1A120D` |

Grain/noise texture on the cream background via CSS pseudo-element with SVG feTurbulence filter. Subtle — like old paper stock.

## Typography

- **Display / Headlines:** "Bodoni Moda" (Google Fonts) — high-contrast serif with dramatic thick/thins that evoke vintage Cuban print posters and cigar-box labels. Used at oversized scale, sometimes rotated or bleeding off-edge.
- **Body:** "DM Sans" (Google Fonts) — clean, geometric sans with enough warmth to avoid feeling sterile. Legible at small sizes.
- **Mono / Prices:** "JetBrains Mono" (Google Fonts) — for prices, hours, addresses — gives a stamped/receipt feel.

None of the banned fonts are used.

## Layout Principles

- **Asymmetric, editorial grid.** No centered-everything heroes. Content shifts left/right across sections.
- **Overlapping elements:** images overlap text blocks, decorative stamps/stickers sit at slight rotations over section edges.
- **Huge type that bleeds:** section headlines in massive Bodoni Moda, sometimes clipped by the viewport edge.
- **Varied section rhythm:** alternating tall/short sections, full-bleed strips (marquee, color-block CTAs) breaking up the scroll.
- **Ticket-stub price tags:** prices displayed in small rotated badge/tag elements.
- **Thick rules and dividers:** heavy horizontal/vertical lines separating content areas, like a broadsheet or playbill.

## Texture & Decoration

- Paper grain noise on body background (SVG feTurbulence, opacity ~0.03).
- Misregistered two-color print effect on select headings (duplicate text offset 2-3px in coral, behind the main espresso-brown text).
- Stamped/badge elements for labels ("NEW", "HOUSE FAVORITE", roast levels).
- Slightly rotated sticker elements for decorative flair.
- Thick double-rule borders on feature cards.

## Motion (GSAP + ScrollTrigger)

- **Headline reveals:** large headlines slide/fade in as they enter viewport.
- **Parallax stickers:** decorative SVG elements move at different scroll speeds.
- **Marquee strip:** continuously scrolling "CAFECITO · COLADA · CORTADITO · CAFÉ CON LECHE ·" in a horizontal band.
- **Menu item stagger:** items slide in one-by-one when section enters view.
- **Rotating bean:** SVG coffee bean slowly rotates on scroll.
- **All motion respects `prefers-reduced-motion`:** animations disabled/simplified via media query check in JS. Initial states set from JS (not CSS) so content is visible without JS.

## Imagery

All hand-built SVG/CSS illustrations — no photos needed:
- Coffee cup silhouettes
- Coffee bean shapes
- Ventanita window frame
- Palm frond decorative element
- Roaster drum illustration
- Stylized neighborhood map for Visit page
- Coffee bag label decorative frame

## Responsive Strategy

- Mobile-first CSS with Tailwind breakpoints.
- Mobile nav: hamburger menu with slide-in panel.
- At 390px: single column, readable type (min 16px body), no horizontal overflow.
- At 1440px: full editorial layout with overlaps and bleeds.
- `overflow-x: clip` on `<html>` only as last resort if bleed elements cause issues.
