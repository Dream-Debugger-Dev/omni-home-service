# UI/UX Design Brief — Omni Home Service
**Version:** 3.0 (7 Dec 2026) | **Status:** Implemented locally, awaiting client review

## 1. Design objective
Build a confident, clean, conversion-focused deep-cleaning website for homes, offices and other properties. Follow the section order and element placement of the client's reference, https://urbanprodeepcleaning.com/ (`docs/design/REFERENCE_LAYOUT_ANALYSIS.md`), while making an original Omni-branded experience.

## 2. Brand source
The client's supplied original Omni logo is the primary identity reference. Preserve its house / broom / sparkle motif and original artwork. Do not redraw, distort, recolor or replace the logo without approval, and never rely on an AI-rendered logo or on text on clothing in an image. The original PNGs are committed in `public/assets/branding/`; see `docs/ASSET-MANIFEST.md`.

## 3. Palette
| Token | Hex | Use |
|---|---|---|
| Omni Red | #EC080A | Primary CTA, active states, highlights |
| Deep Red | #97090C | Hover / deep accent |
| Charcoal | #171717 | Primary text, dark sections |
| White | #FFFFFF | Main canvas and cards |
| Soft Blush | #FFF1F1 | Soft tinted sections |
| Slate Grey | #6B7280 | Secondary text and borders |

These are working sampled/proposed values from the supplied raster logo, not a separate corporate brand approval. Use red sparingly but decisively. WhatsApp green (#25D366) is allowed only on WhatsApp controls.

## 4. Visual direction
- Bright, clean white and blush surfaces with red brand accents, charcoal typography and dark bands for rhythm.
- A recurring motif from the logo: a blush disc with a dashed ring and red four-point sparkles.
- Strong cleaning-focused hero with a welcoming model, a clear CTA hierarchy and a short enquiry form.
- Service cards feel substantial and easy to scan: a large 4:3 picture, number and tag, title, concise description and two round action buttons (WhatsApp and Phone).
- Trust points and the Google rating are prominent but never fabricated.
- **Section rhythm** (alternating light and dark, as the reference does with its own palette): hero (blush), benefits (white, overlapping the hero), services (white), about (blush), ticker (charcoal), call-to-action (red), gallery (white), statistics (charcoal sheet), how it works (white), FAQ (blush), contact (white), footer (charcoal sheet). The statistics band and the footer are "sheets": rounded top corners (36 px, `--sheet-overlap`) that slide up over the section above, which pads for it.
- Cards share one radius (20 px), border and shadow. Numbers are outlined, icons sit in red circles, headings carry one red accent word.
- Avoid the previous forest-green / lime editorial concept.
- Do not copy reference website text, photos, logos, exact layout, colours or source code.

## 5. Typography
Manrope (800, tight tracking) for headings and DM Sans for body text, loaded from Google Fonts. No other fonts or paid font services.

## 6. Responsive behaviour
Mobile-first. Breakpoints in use:
- **Header:** the menu replaces the links below 860 px; the WhatsApp button is icon-only below 1100 px.
- **Hero:** three zones from 1200 px; copy and model with the panel as a row below from 900 to 1199 px; everything stacked below 900 px.
- **Benefits:** 4 columns from 1024 px, 2 from 600 px, 1 below.
- **Services (11 cards plus the closing tile, 12):** 3 columns from 900 px, 2 from 640 px, compact rows below 640 px. 12 divides evenly into each, so the last row is never short. Every card uses the same 4:3 picture frame.
- **About:** text and collage side by side from 860 px, stacked below.
- **Gallery (11 pictures plus the note tile, 12):** 4 columns from 1100 px, 3 from 700 px, 2 below; on phones the first tile and the note tile take the full width.
- **Statistics:** 4 in a row from 1100 px, 2 × 2 from 480 px, one per row below.
- **Contact:** form and card side by side above 960 px, stacked below.
- Fixed mobile contact actions must not cover page content or browser safe areas.
Review at 320, 375, 640, 768, 900, 1024, 1180 and 1440 CSS pixels.

## 7. Core components
- Header with logo, anchor navigation, Call and WhatsApp
- Cleaning-focused hero: model, statistics, enquiry form
- Benefits row
- Manual Google rating tile (5.0 / 27) linking to the supplied Google listing
- Service cards for the 11 approved services (`src/data/services.ts`) with a designed fallback tile where a picture is missing, and a closing "Not sure which service?" tile
- About with a picture collage
- Moving service ticker
- Call-to-action banner
- Service gallery (illustrations, labelled)
- Statistics band
- Testimonials (only when genuine ones are supplied)
- How an enquiry works, FAQ
- Contact section with the enquiry form, and the footer
- Floating WhatsApp action and mobile call dock

## 8. Imagery
The 11 service pictures and the hero model are AI-generated, illustrative promotional images from the visual asset pack (7 Dec 2026). They are never presented as Omni's team or completed jobs: every place they appear carries a visible note or tag ("Illustrative AI-generated image." under the hero model; "Images are illustrative AI-generated visuals. They do not show Omni's team or completed jobs." under the services, the gallery and the About collage; an "Illustration" tag on each gallery tile). Pictures are fitted, never cropped, because each service image carries its own title; the model keeps its aspect ratio. The model's shirt is left unbranded.
Prefer client-owned / approved photos when they arrive; they replace the pack images through `src/data/services.ts` and `src/data/gallery.ts`. Do not use screenshots of the reference website, stock photos presented as Omni's work, or collage images as single-service pictures.

## 9. Accessibility
Semantic headings, keyboard-operable menu, FAQ and ticker pause button, visible focus states (3 px red outline), contrast checked on every surface, descriptive alt text (decorative images empty), reduced-motion support (the ticker stops, animations end) and touch targets of at least 44 px (icon buttons are 46 px).
