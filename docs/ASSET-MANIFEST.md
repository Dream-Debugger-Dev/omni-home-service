# Omni Home Service — Asset Manifest

All paths are relative to the repository root. Integrated 30 Nov 2026; updated 1 Dec 2026 (business card removed from the page) and 2 Dec 2026 (service list grown from 4 to 11, so 7 service images are now required).

## How assets are organised

| Folder | Holds |
|---|---|
| `public/assets/branding/` | The client-supplied originals: logos, marks, social and print artwork, and the favicon ZIP. Large, never edited, kept as the brand kit. |
| `public/assets/branding/web/` | Web-sized copies the pages actually load (WebP/PNG). **Generated** by `scripts/optimize-brand-assets.py`; do not edit by hand. |
| `public/assets/services/` | The service catalogue illustrations: 4 of the 11 approved services are supplied (moved here from `branding/` with their filenames unchanged); 7 are still required (see below). |
| `public/` (root) | Favicons and the Apple touch icon, extracted from `omni-favicon-png-pack.zip` by the same script. |
| `public/assets/images/` | Reserved for approved, optimized photographs (none supplied yet). |

The site never loads the multi-megabyte originals. Every image reference goes through `assetUrl()` (`src/lib/assets.ts`), and every size and alt text lives in `src/config/brand.ts` (brand artwork) or `src/data/services.ts` (service images).

## Brand identity assets (`public/assets/branding/`)

| Original | Web copy | Where it is used |
|---|---|---|
| `omni-horizontal-logo-transparent.png` | `web/omni-horizontal-logo-480w.webp` | Header logo, on white. The export has stray fragments below the artwork; the script removes them. |
| `omni-primary-logo-transparent-4x.png` | `web/omni-primary-logo-480w.webp` | About section, on blush. |
| `omni-full-logo-white-transparent.png` | `web/omni-full-logo-white-360w.webp` | Footer, on charcoal. |
| `omni-full-logo-black-transparent.png` | none | Not used on the page (no light surface needs a black logo). Kept for print and documents. |
| `omni-brand-mark-red-transparent-4k.png` | `web/omni-brand-mark-red-320w.webp` | Hero visual (decorative). |
| `omni-brand-mark-transparent-4k.png` | none | Original-colour mark. Not used: the red mark suits the page. |
| `omni-watermark-red-10pct-transparent.png` | `web/omni-watermark-red-400w.webp` | Decorative only, four places: services heading, trust band, Why Omni band, contact block. Already about 10% opacity. |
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

The business card, the WhatsApp catalogue cover and the social profile logo are for print and off-site profiles. The page loads only the web copies listed above, so the 20 MB of originals never reach a visitor's browser (they are still published with the site as static files).

## Service catalogue assets (`public/assets/services/`)

The 11 client-approved services (final list, 2 Dec 2026), in the client's order. The list, the order and the image table live in `src/data/services.ts`.

| # | Service | File expected in `public/assets/services/` | Status |
|---|---|---|---|
| 1 | Carpet Cleaning | `omni-catalogue-carpet-cleaning.png` | **Required.** Fallback tile shown meanwhile |
| 2 | Kitchen Cleaning | `omni-catalogue-kitchen-cleaning.png` | Supplied |
| 3 | Bathroom Cleaning | `omni-catalogue-bathroom-cleaning.png` | Supplied |
| 4 | Window Cleaning | `omni-catalogue-window-cleaning.png` | Supplied |
| 5 | Sofa & Upholstery Cleaning | `omni-catalogue-sofa-upholstery-cleaning.png` | Supplied |
| 6 | House Deep Cleaning | `omni-catalogue-house-deep-cleaning.png` | **Required.** Fallback tile shown meanwhile |
| 7 | Office Deep Cleaning | `omni-catalogue-office-deep-cleaning.png` | **Required.** Fallback tile shown meanwhile |
| 8 | Apartment Deep Cleaning | `omni-catalogue-apartment-deep-cleaning.png` | **Required.** Fallback tile shown meanwhile |
| 9 | Villa Deep Cleaning | `omni-catalogue-villa-deep-cleaning.png` | **Required.** Fallback tile shown meanwhile |
| 10 | New Building Deep Cleaning | `omni-catalogue-new-building-deep-cleaning.png` | **Required.** Fallback tile shown meanwhile |
| 11 | Shopping Mall Deep Cleaning | `omni-catalogue-shopping-mall-deep-cleaning.png` | **Required.** Fallback tile shown meanwhile |

The four supplied files were moved from `public/assets/branding/` with their filenames preserved. All are 1600×1200 (4:3).

**What a card shows.** The picture sits in a 4:3 frame and is fitted inside it with `object-fit: contain`, never cropped, because the supplied cards carry their own title, tagline and footer text. A service with no picture shows a designed fallback tile instead: the service icon on a blush disc, with the same red top bar and red sparkles as the catalogue cards. The tile is drawn in CSS and SVG (no image file) and is decorative, since the card heading names the service. It is never a stock photo, a generated picture, or another service's illustration.

**What the 7 new images should be.**
- 1600×1200 px, 4:3, PNG, named exactly as in the table (or set `file`, `width` and `height` in the registry), ideally under 100 KB each like the four supplied files.
- The same style as the supplied four: a white card with a red bar along the top, the small "OMNI HOME SERVICE" label, a red uppercase title and a one-line tagline, a simple flat illustration, and the charcoal footer strip with the phone number.
- **Footer wording (decided 2 Dec 2026):** the footer strip on the seven new cards reads **"PROFESSIONAL CLEANING SERVICES"**. The supplied four keep "PROFESSIONAL HOME DEEP CLEANING" because it is baked into the client's artwork and we do not edit that. Until the client re-issues those four, the two wordings will differ; list that as a client decision, do not retouch the files.
- The page never relies on the words inside a picture: the service name is always the card's own heading (real text, 16 px or larger), and on phones the picture is only a thumbnail of about 90 px.
- Illustrations, not photographs of Omni jobs, unless the client supplies photos they own. No prices, offers, guarantees or claims in the artwork.

**How to add or replace an image.**
1. Save the file in `public/assets/services/`.
2. In `src/data/services.ts`, add or edit the service's entry in `serviceImages`. `alt` is required and should describe the picture. If the file is not `omni-catalogue-<service id>.png`, or not 1600×1200, set `file`, `width` and `height` too.
3. Run `npm run build` and check the card. The fallback tile disappears on its own for that service.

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
python scripts/optimize-brand-assets.py
```

Needs Python 3 and Pillow. It empties and refills `public/assets/branding/web/` and rewrites the favicon files in `public/`. Afterwards, check that the width and height in `src/config/brand.ts` match the sizes the script prints, and run `npm run build`.

## Asset usage rules

- Use the real supplied Omni logo assets; do not recreate the logo with text or CSS.
- Prefer the horizontal logo in the header. Use a compact mark only where space requires it.
- Preserve aspect ratio; never stretch or crop a logo. Logos are sized by height only (`src/styles/components/logo.css`).
- Do not use the white logo on a white background or the black logo on a dark background. The white logo sits on charcoal in the footer.
- Use the watermark at low visual prominence only; it must not reduce text contrast. Decorative images have empty `alt` text and `aria-hidden`.
- Service catalogue graphics are illustrations, not photographic before/after evidence. The page says so under the service cards. Do not present them as real cleaning photos or customer results.
- Do not stand in for a missing service image with a stock photo, a generated picture, another service's illustration or the brand mark. The designed fallback tile is the stand-in until the client supplies the file.
- All assets are static local files. No remote image dependencies, paid APIs or new packages.
- Public file paths are document-relative (`./assets/...`) so they work on the GitHub Pages project path (`/omni-home-service/`) and on a custom domain. Never write a leading `/` in an image path (see the note in `src/lib/assets.ts`).
