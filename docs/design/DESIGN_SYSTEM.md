# Design System — Omni Home Service

**Status:** Client-reference aligned proposal, based on supplied Omni logo (30 Nov 2026).

## Brand principle
Preserve the client's original red Omni logo and use it as the source for website colors. Do not apply the previous forest-green / lime concept. Do not redraw or recolor the logo.

## Working palette
| Token | Hex | Role |
|---|---|---|
| Omni Red | #EC080A | Primary actions, highlights, key icons |
| Deep Red | #97090C | Hover states and deeper red accents |
| Charcoal | #171717 | Main text and dark sections |
| White | #FFFFFF | Main background and cards |
| Soft Blush | #FFF1F1 | Soft accent surfaces |
| Slate Grey | #6B7280 | Secondary text and borders |

Values are sampled / proposed from the supplied raster logo and may be fine-tuned against the original PNG. WhatsApp green is reserved for the WhatsApp control only.

## Typography
Manrope (800, tight tracking) for headings and DM Sans for body text, both loaded from Google Fonts. The earlier serif accent (Playfair Display) is removed. Headings carry one red accent word; the hero adds a hand-drawn sweep underneath it. Body text is 15 to 19 px and nothing on the page is under 12 px.

## Components
Header with logo and Call and WhatsApp buttons, hero with a compact Google rating chip, trust band (three client statements and a rating card), service cards with the catalogue illustrations, Why Omni steps, about, optional genuine gallery/reviews, FAQ, contact CTA, footer, and the persistent quick-contact action (phone dock or floating WhatsApp button). Rating stars use brand red; WhatsApp green appears only on WhatsApp controls.

## Imagery
Prefer approved client-owned images. Use properly licensed representative stock images only as temporary placeholders, never as claims of Omni's team or jobs. Do not copy photos from the reference website.

## Logo
The original logo files are committed under `public/assets/branding/` (brand kit) and the site uses their web-sized copies from `public/assets/branding/web/`: the horizontal logo on white in the header, the white logo on charcoal in the footer, the primary logo on blush in About, and the red mark and a 10% watermark as restrained decoration. Never replace the logo with a text wordmark. Sizes are by height only, so the artwork keeps its ratio. See `docs/ASSET-MANIFEST.md`.

## Responsive and accessibility
Mobile-first, no horizontal overflow, accessible menu and FAQ, visible focus, good contrast, descriptive alt text, reduced-motion support and touch-friendly targets.
