# Omni Home Service — Asset Manifest

All paths are relative to the repository root. Integrated 30 Nov 2026; updated 1 Dec 2026 (business card removed from the page).

## How assets are organised

| Folder | Holds |
|---|---|
| `public/assets/branding/` | The client-supplied originals: logos, marks, social and print artwork, and the favicon ZIP. Large, never edited, kept as the brand kit. |
| `public/assets/branding/web/` | Web-sized copies the pages actually load (WebP/PNG). **Generated** by `scripts/optimize-brand-assets.py`; do not edit by hand. |
| `public/assets/services/` | The four service catalogue illustrations, moved here from `branding/` with their filenames unchanged. |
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
| `omni-social-media-cover-banner.png` | `web/omni-social-preview-1200x630.png` | Link preview (`og:image`, `twitter:image`). The 1640×624 cover is fitted into a 1200×630 frame with its edge colours extended, so nothing is cropped. |
| `omni-business-card-front.png` | none | Not used on the page (removed from the process section on 1 Dec 2026 after the repository audit: it is print artwork with the contact details baked into a picture, and a card is not evidence of the service). Kept in the brand kit for print. |
| `omni-business-card-back.png` | none | Not used: it carries a "QR code placeholder". Use it only once a real QR code replaces the placeholder. |
| `omni-whatsapp-catalogue-cover.png` | none | For the WhatsApp Business catalogue, not the website. |

The business card, the WhatsApp catalogue cover and the social profile logo are for print and off-site profiles. The page loads only the web copies listed above, so the 20 MB of originals never reach a visitor's browser (they are still published with the site as static files).

## Service catalogue assets (`public/assets/services/`)

Moved from `public/assets/branding/` with filenames preserved. Used on the four service cards, 1600×1200, never cropped:

- `omni-catalogue-sofa-upholstery-cleaning.png`
- `omni-catalogue-kitchen-cleaning.png`
- `omni-catalogue-bathroom-cleaning.png`
- `omni-catalogue-window-cleaning.png`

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
- All assets are static local files. No remote image dependencies, paid APIs or new packages.
- Public file paths are document-relative (`./assets/...`) so they work on the GitHub Pages project path (`/omni-home-service/`) and on a custom domain. Never write a leading `/` in an image path (see the note in `src/lib/assets.ts`).
