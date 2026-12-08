# Design System — Omni Home Service

**Status:** Client-reference aligned, based on the supplied Omni logo (30 Nov 2026); updated 7 Dec 2026 for the reference-layout rework.

## Brand principle
Preserve the client's original red Omni logo and use it as the source for website colors. Do not apply the previous forest-green / lime concept. Do not redraw or recolor the logo.

## Working palette
Defined once as CSS variables in `src/styles/tokens.css`.

| Token | Hex | Role |
|---|---|---|
| Omni Red (`--red`) | #EC080A | Primary actions, highlights, key icons, large accent text (4.6:1 on white) |
| Deep Red (`--red-deep`) | #97090C | Hover states, deeper red accents, small red text on blush |
| Red on dark (`--red-on-dark`) | #FF6B6D | Small red text and icons on charcoal (6.5:1; Omni Red there is 3.9:1, fine for large text only) |
| Charcoal (`--charcoal`) | #171717 | Main text and dark sections |
| White (`--white`) | #FFFFFF | Main background and cards |
| Soft Blush (`--blush`) | #FFF1F1 | Soft accent surfaces |
| Slate (`--slate`) / Slate dark (`--slate-dark`) | #6B7280 / #4B5563 | Secondary text on white (4.8:1) / body text, also on blush (6.9:1) |
| On dark / muted (`--on-dark`, `--on-dark-muted`) | #E5E5E5 / #A3A3A3 | Text on charcoal |
| WhatsApp (`--whatsapp`, `--whatsapp-deep`) | #25D366 / #1EBE5A | The WhatsApp controls only, always with charcoal text or glyph (9.5:1) |
| Sheet overlap (`--sheet-overlap`) | 36px | How far a dark band with rounded top corners slides over the section above it |

Values are sampled / proposed from the supplied raster logo and may be fine-tuned against the original PNG.

## Typography
Manrope (800, tight tracking) for headings and DM Sans for body text, both loaded from Google Fonts. The earlier serif accent (Playfair Display) is removed. Headings carry one red accent word; the hero adds a hand-drawn sweep underneath it. Body text is 15 to 19 px and nothing on the page is under 12 px.

## Surfaces and rhythm
Light and dark bands alternate (see `docs/design/DESIGN_BRIEF.md`, section 4). Dark bands use charcoal; the statistics band and the footer are "sheets" with 36 px rounded top corners that slide up over the previous section, which keeps `padding-bottom` for the overlap. The red call-to-action banner carries the logo's rings, sparkles and the watermark. Cards share a 20 px radius, a 1 px `--line` border and a soft shadow.

## Components
- Pill buttons (`.button`, 52 px tall): red, WhatsApp green, outline light / dark, white-on-red.
- Round icon buttons: 46 px, WhatsApp (green, charcoal glyph) and Phone (red). They have no visible text, so each carries an `aria-label` naming the action and the service.
- Header with logo, links and Call / WhatsApp buttons; hero with the model on a blush disc, statistics tiles and the compact enquiry form; benefits cards with outlined numbers; service cards; about with a picture collage and a round Omni-mark tag; ticker band; call-to-action banner; gallery tiles with an "Illustration" tag; statistics band; how-it-works steps; FAQ accordion; contact form card and contact card; footer; and the persistent quick-contact action (phone dock or floating WhatsApp button).
- Rating stars use brand red. WhatsApp green appears only on WhatsApp controls.
- Icons: Lucide React, plus the real WhatsApp glyph (`WhatsAppIcon`, Simple Icons 16.40.0, CC0 1.0). Lucide has no WhatsApp brand icon and its chat bubble does not read as WhatsApp.

## Imagery
The service pictures and the hero model come from the AI-generated visual asset pack (7 Dec 2026). They are illustrative, are labelled as such wherever they appear, and are never shown as Omni's team or completed jobs. Service pictures sit in a 4:3 frame with `object-fit: contain` (each carries its own title); the model is a portrait 3:4 cutout, never cropped. Prefer approved client-owned photos when they exist. Do not copy photos from the reference website.

## Logo
The original logo files are committed under `public/assets/branding/` (brand kit) and the site uses their web-sized copies from `public/assets/branding/web/`: the horizontal logo on white in the header, the white logo on charcoal in the footer, the red mark on the About collage tag, and a 10% watermark as restrained decoration. Never replace the logo with a text wordmark. Sizes are by height only, so the artwork keeps its ratio. See `docs/ASSET-MANIFEST.md`.

## Responsive and accessibility
Mobile-first, no horizontal overflow, accessible menu, FAQ and ticker pause button, visible focus, good contrast, descriptive alt text, reduced-motion support and touch-friendly targets. Breakpoints: see `docs/design/DESIGN_BRIEF.md`, section 6.
