# Omni Home Service

Static, responsive cleaning-services website for Omni Home Service, Hyderabad. The client-selected reference is https://urbanprodeepcleaning.com/; use it for broad service-site direction only, with original Omni branding and implementation.

## Current direction
- Cleaning-services-focused website (not general home maintenance).
- Original client Omni logo, integrated site-wide, with a logo-derived red / charcoal / white palette.
- Eleven client-approved service categories (2 Dec 2026): Carpet, Kitchen, Bathroom, Window, Sofa & Upholstery, House, Office, Apartment, Villa, New Building and Shopping Mall Deep Cleaning. They are defined once in `src/data/services.ts`; the cards, hero, About, footer, page title and description and structured data all read from it.
- Google rating displayed manually as 5.0 / 27 reviews from the supplied 30 Nov 2026 screenshot (a chip under the hero buttons and a card in the trust section), linked to the Google Business Profile and dated "As of 30 Nov 2026". Not live.
- The client's three value statements are shown exactly as supplied, with no added proof claims.
- Call and WhatsApp are always within reach: header buttons, hero buttons, a phone menu with both, and a persistent contact action (a bottom dock on phones, a floating WhatsApp button on larger screens).
- No paid APIs, backend, database, Worker or billing for v1.
- GitHub Pages hosting; custom domain pending.

## Page structure
One page, in this order. The ids are canonical and defined once in `src/data/navigation.ts`:

| Id | Section |
|---|---|
| `#top` | Hero: tagline, Call and WhatsApp buttons, rating chip, brand-mark visual |
| `#trust` | The three client statements and the Google rating card |
| `#services` | Eleven cleaning service cards (catalogue illustration or designed fallback tile) and a closing "Not sure which service?" tile |
| `#why-omni` | Why Omni: three numbered enquiry steps |
| `#about` | About |
| `#faq` | Cleaning FAQ |
| `#contact` | Call, email and WhatsApp card, then the footer (`#footer`) |

## Confirmed contact details
- Business: Omni Home Service
- Email: omnihomeservice1@gmail.com
- Phone: 07842306364 (+91 78423 06364)
- WhatsApp: same number, confirmed
- Location context: Hyderabad, Telangana, India
- Google profile: https://maps.app.goo.gl/5rsidWr5NEthbYHBA

## Stack
React + TypeScript + Vite + Tailwind CSS v4 + Lucide React. GitHub Actions deploys static `dist/` to GitHub Pages. Build-time prerender and SEO generation are retained.

## Local development
Requires Node.js 22 or newer.
```bash
git pull origin main
npm ci
npm run dev
```

## Production checks
```bash
npm run typecheck
npm run build
npm run preview
```

## GitHub Pages
Repository: https://github.com/Dream-Debugger-Dev/omni-home-service  
Current preview: https://dream-debugger-dev.github.io/omni-home-service/  
Workflow: `.github/workflows/deploy.yml`  
Vite base path must remain relative: `./`.

## Brand assets
The client-supplied Omni artwork is committed and integrated. Never recreate the logo with text or CSS, or replace it with a generated mark. `docs/ASSET-MANIFEST.md` lists every file and where it is used.

| Location | Contents |
|---|---|
| `public/assets/branding/` | Original logos, marks, social and print artwork, and the favicon ZIP (the brand kit; the site does not load these large files) |
| `public/assets/branding/web/` | Web-sized WebP/PNG copies the pages load. Generated, do not edit |
| `public/assets/services/` | The service catalogue illustrations (4 of 11 supplied so far; the other 7 show a designed tile until they arrive) |
| `public/` | Favicons, Apple touch icon, `favicon.ico`, web manifest |

Where they appear: horizontal logo in the header, white logo in the footer, primary logo in About, red mark in the hero, a low-opacity watermark as decoration, the WhatsApp profile picture on the contact card, and the social cover as the link preview image. The business card is print artwork and is not shown on the page.

The service images are designed illustrations, not photos of completed work, and the page says so.

To add or replace a service image: put the file in `public/assets/services/` (1600 × 1200, named `omni-catalogue-<service id>.png`), then add or edit that service's entry in `serviceImages` in `src/data/services.ts` (the alt text is required) and run `npm run build`. Every card frames its picture at 4:3, so a replacement keeps the same proportions.

If an original file changes, regenerate the web copies and favicons (needs Python 3 and Pillow), then rebuild:
```bash
python scripts/optimize-brand-assets.py
npm run build
```
Image URLs are document-relative (`./assets/...`), built with `assetUrl()` in `src/lib/assets.ts`, so they work on the GitHub Pages project path and on a custom domain.

## Core documents
- `AGENTS.md`: coding-agent rules and client direction
- `docs/ASSET-MANIFEST.md`: every brand asset, its web copy and where it is used
- `docs/product/PRD.md`: goals, scope and acceptance criteria
- `docs/design/DESIGN_BRIEF.md`: red identity, responsive and visual direction
- `docs/engineering/SITE_NAVIGATION_FLOW.md`: sitemap, user journeys and static architecture
- `docs/delivery/IMPLEMENTATION_PLAN.md`: delivery status, QA results and launch checklist
- `docs/delivery/REPO_AUDIT_2026-11-30.md`: the audit and how each gap was resolved
- `docs/delivery/KIRO_HANDOFF.md`: current state and rules for the next Kiro session

See `docs/README.md` for the full document index.

## Content integrity
Do not invent prices, testimonials, review quotes, experience years, guarantees, certifications, service areas, inclusions or business hours. The 5.0 / 27 Google rating is a manually maintained screenshot snapshot, not a live feed. Use approved/licensed cleaning imagery; do not imply stock images show Omni's actual staff or completed jobs.
