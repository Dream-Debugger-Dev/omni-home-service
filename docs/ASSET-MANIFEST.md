# Omni Home Service — Asset Manifest

All paths are relative to the repository root. Integrated 30 Nov 2026; updated 1 Dec 2026 (business card removed from the page), 2 Dec 2026 (service list grown from 4 to 11) and 7 Dec 2026 (the visual asset pack: 11 service images and a hero model, now on every service card; see "Visual asset pack" below).

## How assets are organised

| Folder | Holds |
|---|---|
| `public/assets/branding/` | The client-supplied originals: logos, marks, social and print artwork, and the favicon ZIP. Large, never edited, kept as the brand kit. |
| `public/assets/branding/web/` | Web-sized copies the pages actually load (WebP/PNG). **Generated** by `scripts/optimize-brand-assets.py`; do not edit by hand. |
| `public/assets/services/` | The client's four service catalogue illustrations (moved here from `branding/` with their filenames unchanged). Since 7 Dec 2026 the page no longer loads them (the pack images are used instead), but they stay here and can be restored per service (see below). |
| `public/images/services/` | The visual pack's 11 service images, PNG originals (1448 × 1086, 4:3). Never loaded by a page. |
| `public/images/services/web/` | **Generated** WebP copies the pages load: `<service id>-480w.webp` and `-960w.webp`. Made by `scripts/optimize-visual-assets.py`; do not edit by hand. |
| `public/images/hero/` | The pack's hero model, PNG original (`omni-hero-model.png`, 1086 × 1448, transparent). Never loaded by a page. |
| `public/images/hero/web/` | **Generated** WebP copies of the hero model (540, 810 and 1086 w, lossless alpha). |
| `public/` (root) | Favicons and the Apple touch icon, extracted from `omni-favicon-png-pack.zip` by the same script. |
| `public/assets/images/` | Reserved for approved, optimized photographs of real work (none supplied yet). |

The site never loads the multi-megabyte originals. Every image reference goes through `assetUrl()` (`src/lib/assets.ts`), and every size and alt text lives in `src/config/brand.ts` (brand artwork) or `src/data/services.ts` (service images).

## Brand identity assets (`public/assets/branding/`)

| Original | Web copy | Where it is used |
|---|---|---|
| `omni-horizontal-logo-transparent.png` | `web/omni-horizontal-logo-480w.webp` | Header logo, on white. The export has stray fragments below the artwork; the script removes them. |
| `omni-primary-logo-transparent-4x.png` | `web/omni-primary-logo-480w.webp` | Not on the page since 7 Dec 2026 (the About section now shows a picture collage with the red mark; the file and the `brand.primaryLogo` entry stay available). |
| `omni-full-logo-white-transparent.png` | `web/omni-full-logo-white-360w.webp` | Footer, on charcoal. |
| `omni-full-logo-black-transparent.png` | none | Not used on the page (no light surface needs a black logo). Kept for print and documents. |
| `omni-brand-mark-red-transparent-4k.png` | `web/omni-brand-mark-red-320w.webp` | The round tag in the middle of the About collage (decorative). It no longer appears in the hero. |
| `omni-brand-mark-transparent-4k.png` | none | Original-colour mark. Not used: the red mark suits the page. |
| `omni-watermark-red-10pct-transparent.png` | `web/omni-watermark-red-400w.webp` | Decorative only, five places: behind the hero model, the services heading, the call-to-action banner (inverted to white), the Why Omni section and the contact card. Already about 10% opacity. |
| `omni-social-profile-logo-white-3072.png` | `web/omni-logo-512.png` | Square logo in the structured data (`LocalBusiness.logo`). Also the social profile avatar. |
| `omni-whatsapp-business-profile-logo.png` | `web/omni-whatsapp-profile-192w.webp` | Avatar on the WhatsApp card in the contact section. |
| `omni-favicon-png-pack.zip` | `public/favicon-*.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `favicon.ico` | Browser tab, home-screen and search-result icons (see below). The ZIP itself is never linked from the site. |

## Marketing and print assets (`public/assets/branding/`)

| Original | Web copy | Where it is used |
|---|---|---|
| `omni-social-media-cover-banner.png` | `web/omni-social-preview-1200x630.png` | Link preview (`og:image`, `twitter:image`). The 1640×624 cover is fitted into a 1200×630 frame with its edge colours extended, so nothing is cropped. **Pending the client (2 Dec 2026):** the cover lists only "Sofa • Kitchen • Bathroom • Windows" under "Professional Home Deep Cleaning", so it no longer covers all 11 services. Do not create, generate or retouch a replacement. Keep this cover until the client supplies a new one together with suitable approved images, then update `socialPreview.alt` in `src/config/brand.ts`, which describes the current artwork. |
| `omni-business-card-front.png` | none | Not used on the page (removed from the process section on 1 Dec 2026 after the repository audit: it is print artwork with the contact details baked into a picture, and a card is not evidence of the service). Kept in the brand kit for print. |
| `omni-business-card-back.png` | none | Not used: it carries a "QR code placeholder". Use it only once a real QR code replaces the placeholder. |
| `omni-whatsapp-catalogue-cover.png` | none | For the WhatsApp Business catalogue, not the website. |

The business card, the WhatsApp catalogue cover and the social profile logo are for print and off-site profiles. The page loads only the web copies listed above, so the 20 MB of brand originals (and the 28 MB of visual-pack originals, below) never reach a visitor's browser. They are still published with the site as static files, because everything in `public/` is copied into `dist/`; move the originals out of `public/` if that is ever unwanted.

## Visual asset pack (`public/images/`, supplied 7 Dec 2026)

Eleven service images and one hero model, supplied by the owner as an AI-generated promotional pack. His two briefs are kept in `docs/delivery/VISUAL_ASSET_PACK_HANDOFF.md` and `docs/delivery/KIRO_VISUAL_ASSET_INTEGRATION_PROMPT.md`. They are **illustrative images, not photographs of Omni's team or completed jobs**, and the page says so wherever they appear (the wording is `imageDisclosure` in `src/config/visuals.ts`). The client has not yet approved AI-generated imagery. The pack was merged into `public/` by copying, every file hash-verified, with nothing overwritten.

| Service id (also the file name) | Original, never loaded | Web copies, loaded |
|---|---|---|
| `carpet-cleaning` | `public/images/services/carpet-cleaning.png` | `public/images/services/web/carpet-cleaning-480w.webp`, `-960w.webp` |
| `kitchen-cleaning` | `public/images/services/kitchen-cleaning.png` | `.../web/kitchen-cleaning-480w.webp`, `-960w.webp` |
| `bathroom-cleaning` | `public/images/services/bathroom-cleaning.png` | `.../web/bathroom-cleaning-480w.webp`, `-960w.webp` |
| `window-cleaning` | `public/images/services/window-cleaning.png` | `.../web/window-cleaning-480w.webp`, `-960w.webp` |
| `sofa-upholstery-cleaning` | `public/images/services/sofa-upholstery-cleaning.png` | `.../web/sofa-upholstery-cleaning-480w.webp`, `-960w.webp` |
| `house-deep-cleaning` | `public/images/services/house-deep-cleaning.png` | `.../web/house-deep-cleaning-480w.webp`, `-960w.webp` |
| `office-deep-cleaning` | `public/images/services/office-deep-cleaning.png` | `.../web/office-deep-cleaning-480w.webp`, `-960w.webp` |
| `apartment-deep-cleaning` | `public/images/services/apartment-deep-cleaning.png` | `.../web/apartment-deep-cleaning-480w.webp`, `-960w.webp` |
| `villa-deep-cleaning` | `public/images/services/villa-deep-cleaning.png` | `.../web/villa-deep-cleaning-480w.webp`, `-960w.webp` |
| `new-building-deep-cleaning` | `public/images/services/new-building-deep-cleaning.png` | `.../web/new-building-deep-cleaning-480w.webp`, `-960w.webp` |
| `shopping-mall-deep-cleaning` | `public/images/services/shopping-mall-deep-cleaning.png` | `.../web/shopping-mall-deep-cleaning-480w.webp`, `-960w.webp` |
| hero model | `public/images/hero/omni-hero-model.png` | `public/images/hero/web/omni-hero-model-540w.webp`, `-810w.webp`, `-1086w.webp` |

**What they are.**
- Service images: 1448 × 1086 px (4:3), each with its category title painted into the picture. The page therefore fits them with `object-fit: contain` and never crops them, and the service name is always real text next to the picture. Web copies: 480 w (31 to 54 KB each, 497 KB in all) and 960 w (79 to 158 KB each, 1,359 KB in all), WebP quality 82. A visitor downloads one size of each picture that is shown, chosen by `srcset` and `sizes`.
- Hero model: a portrait RGBA cutout, 1086 × 1448 px (3:4), the smiling cleaning professional. Web copies: 540 w (69 KB), 810 w (129 KB) and 1086 w (194 KB), WebP quality 84 with full alpha, checked on white, blush and Omni red. It is `object-fit: contain`, decorative (`alt=""`) and loaded eagerly with high priority. The shirt is left unbranded: the arms cover the chest, so the official logo cannot be placed cleanly, and an AI-drawn logo must never be used.
- Quality gate: `scripts/optimize-visual-assets.py` compares each web copy with a same-size resize of its original and stops if the PSNR is below 30 dB. The lowest result was 32.4 dB.

**Where they are used.**

| Picture | Where |
|---|---|
| The 11 service images | The service cards (`ServiceCard` through `ServiceVisual`), the gallery tiles (`GallerySection`), and four of them (house, office, kitchen, sofa & upholstery) in the About collage (`collageIds` in `AboutSection.tsx`) |
| The hero model | The centre zone of the hero only |

**How to replace or add a pack image.**
1. Put the PNG in `public/images/services/<service id>.png` (4:3; the pack is 1448 × 1086). Keep the original.
2. Run `python scripts/optimize-visual-assets.py`. It rewrites the WebP copies and checks their quality.
3. Check or edit the service's entry in `serviceImages` in `src/data/services.ts` (`alt` is required: describe the picture, not the service).
4. Run `npm run build`.

**Usage rules.** Never present these images as Omni's team or completed work. Keep the visible note or tag wherever they appear. Do not use the pack images as evidence of results. Do not treat any logo or lettering inside an image as the Omni logo. Do not use a composite or collage image as a single service picture. When the client supplies real photographs, they replace these through `src/data/services.ts` and `src/data/gallery.ts`.

## Service catalogue assets (`public/assets/services/`)

The client's own four illustrations, supplied before the pack. They are **not loaded by the page since 7 Dec 2026** (the pack images are used on all 11 cards), but they stay in this folder, unedited, so they can be restored. The list, the order and the image table live in `src/data/services.ts`.

| # | Service | File in `public/assets/services/` | Status |
|---|---|---|---|
| 1 | Carpet Cleaning | `omni-catalogue-carpet-cleaning.png` | Never supplied; the pack image is used |
| 2 | Kitchen Cleaning | `omni-catalogue-kitchen-cleaning.png` | Supplied, kept, not loaded |
| 3 | Bathroom Cleaning | `omni-catalogue-bathroom-cleaning.png` | Supplied, kept, not loaded |
| 4 | Window Cleaning | `omni-catalogue-window-cleaning.png` | Supplied, kept, not loaded |
| 5 | Sofa & Upholstery Cleaning | `omni-catalogue-sofa-upholstery-cleaning.png` | Supplied, kept, not loaded |
| 6 to 11 | House, Office, Apartment, Villa, New Building, Shopping Mall | `omni-catalogue-<service id>.png` | Never supplied; the pack images are used |

The four supplied files were moved from `public/assets/branding/` with their filenames preserved. All are 1600 × 1200 (4:3).

**To show one of the client's illustrations instead of the pack image,** set `file` on that service's entry in `serviceImages` (`src/data/services.ts`), for example `'kitchen-cleaning': { alt: '...', file: 'assets/services/omni-catalogue-kitchen-cleaning.png', width: 1600, height: 1200 }`. The file is loaded as it is, so keep it web-sized. A service with no entry at all shows a designed fallback tile (the service icon on a blush disc with a red top bar and sparkles, drawn in CSS and SVG, decorative), never a stock photo or another service's picture.

**If the client supplies its own artwork for the other services,** the earlier specification still applies: 1600 × 1200 px, 4:3, PNG, ideally under 100 KB, in the style of the supplied four (white card, red top bar, "OMNI HOME SERVICE" label, red uppercase title, one-line tagline, flat illustration, charcoal footer strip). The footer strip on new cards reads "PROFESSIONAL CLEANING SERVICES" (decided 2 Dec 2026); the supplied four keep their baked-in "PROFESSIONAL HOME DEEP CLEANING" because we do not edit client artwork. The page never relies on words inside a picture, and the artwork must carry no prices, offers, guarantees or claims.

## Favicons

`scripts/optimize-brand-assets.py` copies these out of the ZIP and builds the `.ico`:

| File in `public/` | From the ZIP | Linked from `index.html` as |
|---|---|---|
| `favicon.ico` | `omni-favicon-256x256.png`, resampled to 16, 32 and 48 px | `rel="icon"` 48×48 |
| `favicon-16x16.png`, `favicon-32x32.png`, `favicon-48x48.png`, `favicon-96x96.png` | the same sizes | `rel="icon"` with `sizes` |
| `apple-touch-icon.png` | `omni-favicon-180x180.png` | `rel="apple-touch-icon"` |
| `icon-192.png`, `icon-512.png` | the same sizes | `rel="icon"` 192×192, and `site.webmanifest` |

Not copied: the 64, 128 and 256 px files (no link needs them).

## Regenerating the web copies

```bash
python scripts/optimize-brand-assets.py     # logos, marks, social images and favicons
python scripts/optimize-visual-assets.py    # the visual pack: service images and the hero model
```

Both need Python 3 and Pillow. The first empties and refills `public/assets/branding/web/` and rewrites the favicon files in `public/`; afterwards check that the width and height in `src/config/brand.ts` match the sizes it prints. The second empties and refills `public/images/services/web/` and `public/images/hero/web/`, and stops if a copy is visibly worse than its original; afterwards keep the widths in `src/data/services.ts` and `src/config/visuals.ts` in step with the sizes it prints. Then run `npm run build`.

## Asset usage rules

- Use the real supplied Omni logo assets; do not recreate the logo with text or CSS.
- Prefer the horizontal logo in the header. Use a compact mark only where space requires it.
- Preserve aspect ratio; never stretch or crop a logo. Logos are sized by height only (`src/styles/components/logo.css`).
- Do not use the white logo on a white background or the black logo on a dark background. The white logo sits on charcoal in the footer.
- Use the watermark at low visual prominence only; it must not reduce text contrast. Decorative images have empty `alt` text and `aria-hidden`.
- Service pictures and the hero model are AI-generated illustrations, not photographic before/after evidence. The page says so under the service cards, the gallery and the About collage, on each gallery tile and under the hero model. Do not present them as real cleaning photos, Omni staff or customer results.
- Do not stand in for a missing service image with a stock photo, another service's illustration or the brand mark. The designed fallback tile is the stand-in until a file exists. Generated pictures are only allowed when the owner supplies them, as with the 7 Dec 2026 pack, and always with the visible disclosure.
- All assets are static local files. No remote image dependencies, paid APIs or new packages.
- Public file paths are document-relative (`./assets/...`) so they work on the GitHub Pages project path (`/omni-home-service/`) and on a custom domain. Never write a leading `/` in an image path (see the note in `src/lib/assets.ts`).
