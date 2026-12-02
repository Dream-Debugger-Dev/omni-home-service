# UI/UX Design Brief — Omni Home Service
**Version:** 2.0 | **Status:** Client-reference aligned proposal

## 1. Design objective
Build a confident, clean, conversion-focused deep-cleaning website for homes, offices and other properties. Follow the broad information architecture and service-card style the client liked in https://urbanprodeepcleaning.com/, while making an original Omni-branded experience.

## 2. Brand source
The client's supplied original Omni logo is the primary identity reference. Preserve its house / broom / sparkle motif and original artwork. Do not redraw, distort, recolor or replace the logo without approval. The original PNGs are committed in `public/assets/branding/`; see `docs/ASSET-MANIFEST.md`.

## 3. Proposed logo-derived palette
| Token | Hex | Use |
|---|---|---|
| Omni Red | #EC080A | Primary CTA, active states, highlights |
| Deep Red | #97090C | Hover / deep accent |
| Charcoal | #171717 | Primary text, dark sections |
| White | #FFFFFF | Main canvas and cards |
| Soft Blush | #FFF1F1 | Soft tinted sections |
| Slate Grey | #6B7280 | Secondary text and borders |

These are working sampled/proposed values from the supplied raster logo, not a separate corporate brand approval. Use red sparingly but decisively. WhatsApp green is allowed only on the WhatsApp action.

## 4. Visual direction
- Bright, clean white/light background with red brand accents and charcoal typography.
- Strong cleaning-focused hero, clear CTA hierarchy and service photography.
- Service cards should feel substantial and easy to scan, with large images, service title, concise description and enquiry action.
- Trust points and Google rating should be prominent but not fabricated.
- Use a restrained dark section where it improves contrast and visual rhythm.
- Avoid the previous forest-green / lime editorial concept.
- Do not copy reference website text, photos, logos, exact layout or source code.

## 5. Typography
Use a highly legible sans-serif family already supported by the project; maintain clear headline/body hierarchy. Do not add fonts or paid font services without need. Existing font setup may be reused if it fits the new design.

## 6. Responsive behaviour
Mobile-first:
- Header collapses into an accessible menu.
- Hero stacks with text and image; primary Call / WhatsApp actions remain easy to reach.
- Service cards (11 services plus a closing enquiry tile, 12 in all) form one column of compact rows below 640 px, two columns from 640 px, three from 900 px and four from 1180 px. 12 divides evenly into every one of those, so the last row is never short. Every card uses the same 4:3 picture frame.
- Trust metrics wrap without clipping.
- Fixed mobile contact actions must not cover page content or browser safe areas.
- Footer stacks cleanly.
Review at 320, 375, 640, 768, 900, 1024 and 1440 CSS pixels.

## 7. Core components
- Header with logo, anchor navigation, Call and WhatsApp
- Cleaning-focused hero with strong enquiry action
- Trust/value proposition strip
- Manual Google rating badge (5.0 / 27) linking to supplied Google listing
- Service cards for the 11 approved services (`src/data/services.ts`) with a designed fallback tile where an illustration has not been supplied, and a closing "Not sure which service?" tile
- Why choose Omni / enquiry process
- About
- Optional genuine gallery and testimonials only if client supplies assets
- Cleaning FAQ
- Contact CTA and footer
- Floating WhatsApp action and mobile call affordance

## 8. Imagery
Prefer client-owned / approved cleaning photos. If unavailable for the preview, use properly licensed representative stock photos and do not imply they depict Omni's team or completed jobs. Do not use screenshots of the reference website as production imagery.

## 9. Accessibility
Semantic headings, keyboard-operable menu and FAQ, visible focus states, sufficient contrast, descriptive alt text, reduced-motion support and minimum touch-friendly controls.
