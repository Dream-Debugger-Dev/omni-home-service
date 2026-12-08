# Omni Home Service

Static, responsive cleaning-services website for Omni Home Service, Hyderabad. The client-selected reference is https://urbanprodeepcleaning.com/; the page follows its section order and element placement, with original Omni branding, wording, imagery and implementation.

## Current direction
- Cleaning-services-focused website (not general home maintenance).
- Original client Omni logo, integrated site-wide, with a logo-derived red / charcoal / white palette.
- Eleven client-approved service categories (2 Dec 2026): Carpet, Kitchen, Bathroom, Window, Sofa & Upholstery, House, Office, Apartment, Villa, New Building and Shopping Mall Deep Cleaning. They are defined once in `src/data/services.ts`; the cards, gallery, ticker, enquiry form, hero, About, footer, page title and description and structured data all read from it.
- The homepage follows the reference's twelve-section flow (7 Dec 2026): header, hero (copy, model, statistics and an enquiry form), benefits, services, about, moving ticker, call-to-action banner, gallery, statistics, testimonials (hidden until genuine ones exist), contact, footer, with how an enquiry works and the FAQ in the testimonials slot. `docs/design/REFERENCE_LAYOUT_ANALYSIS.md` maps every section.
- Imagery is the AI-generated visual asset pack the owner supplied on 7 Dec 2026 (11 service pictures and a hero model). They are illustrations, labelled as such wherever they appear, and never shown as Omni's team or completed jobs.
- Google rating displayed manually as 5.0 / 27 reviews from the supplied 30 Nov 2026 screenshot (a tile in the hero and one in the statistics band), linked to the Google Business Profile and dated "As of 30 Nov 2026". Not live.
- The client's three value statements are shown exactly as supplied (hero and About), with no added proof claims. No statistic, experience figure or testimonial is shown that the client has not confirmed.
- Call and WhatsApp are always within reach: header buttons, hero buttons, a phone menu with both, a WhatsApp and a Phone icon button on every service card, and a persistent contact action (a bottom dock on phones, a floating WhatsApp button on larger screens). WhatsApp controls carry the real WhatsApp glyph.
- The enquiry form has no backend: it builds a message and opens WhatsApp or the visitor's email app, and says plainly that it sends nothing by itself.
- No paid APIs, backend, database, Worker or billing for v1.
- GitHub Pages hosting; custom domain pending.

## Page structure
One page, in this order. The ids are canonical and defined once in `src/data/navigation.ts`:

| Id | Section |
|---|---|
| `#top` | Hero: tagline, Call and WhatsApp buttons, three trust points, the model, statistics and a short enquiry form |
| `#benefits` | Four confirmed benefits |
| `#services` | Eleven cleaning service cards (each with WhatsApp and Phone buttons) and a closing "Not sure which service?" tile |
| `#about` | About: text, value statements and a picture collage |
| `#ticker` | Moving band of the 11 service names, with a pause button |
| `#cta` | Full-width call-to-action banner |
| `#gallery` | "Service gallery" of labelled illustrations ("Recent work" once real photos exist) |
| `#stats` | Dark band of confirmed facts: Google snapshot, service count, based in Hyderabad, contact buttons |
| `#testimonials` | Only when genuine, approved testimonials exist (hidden today) |
| `#why-omni` | How an enquiry works: three steps |
| `#faq` | Cleaning FAQ |
| `#contact` | Enquiry form and the business contact card, then the footer (`#footer`) |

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

## Brand assets and images
The client-supplied Omni artwork is committed and integrated. Never recreate the logo with text or CSS, or replace it with a generated mark. `docs/ASSET-MANIFEST.md` lists every file and where it is used.

| Location | Contents |
|---|---|
| `public/assets/branding/` | Original logos, marks, social and print artwork, and the favicon ZIP (the brand kit; the site does not load these large files) |
| `public/assets/branding/web/` | Web-sized WebP/PNG copies the pages load. Generated, do not edit |
| `public/assets/services/` | The client's four catalogue illustrations. Not loaded since 7 Dec 2026, kept so they can be restored |
| `public/images/services/`, `public/images/hero/` | The visual pack originals (11 service images and the hero model, PNG). Never loaded by a page |
| `public/images/services/web/`, `public/images/hero/web/` | Web-sized WebP copies the pages load. Generated, do not edit |
| `public/` | Favicons, Apple touch icon, `favicon.ico`, web manifest |

Where the brand files appear: horizontal logo in the header, white logo in the footer, the red mark on the About collage tag, a low-opacity watermark as decoration, the WhatsApp profile picture on the contact card, and the social cover as the link preview image. The business card is print artwork and is not shown on the page.

The pack images are AI-generated illustrations. The page says so under the hero model, the services, the gallery and the About collage, and tags every gallery tile "Illustration".

To replace a service picture: put the PNG in `public/images/services/<service id>.png` (4:3), run `python scripts/optimize-visual-assets.py`, check the entry in `serviceImages` in `src/data/services.ts` (the alt text is required) and run `npm run build`. To show one of the client's own illustrations instead, set `file` on that entry. Every card frames its picture at 4:3, so a replacement keeps the same proportions.

If a brand original changes, regenerate the web copies and favicons (needs Python 3 and Pillow), then rebuild:
```bash
python scripts/optimize-brand-assets.py
python scripts/optimize-visual-assets.py
npm run build
```
Image URLs are document-relative (`./assets/...`, `./images/...`), built with `assetUrl()` in `src/lib/assets.ts`, so they work on the GitHub Pages project path and on a custom domain.

## Core documents
- `AGENTS.md`: coding-agent rules and client direction
- `docs/ASSET-MANIFEST.md`: every asset, its web copy and where it is used
- `docs/product/PRD.md`: goals, scope and acceptance criteria
- `docs/design/DESIGN_BRIEF.md`: red identity, responsive and visual direction
- `docs/design/REFERENCE_LAYOUT_ANALYSIS.md`: the reference's structure and how each Omni section maps to it
- `docs/engineering/SITE_NAVIGATION_FLOW.md`: sitemap, user journeys and static architecture
- `docs/delivery/IMPLEMENTATION_PLAN.md`: delivery status, QA results and launch checklist
- `docs/delivery/LAYOUT_REWORK_AUDIT_2026-12-07.md`: the 7 Dec 2026 audit, claims check and QA record
- `docs/delivery/REPO_AUDIT_2026-11-30.md`: the earlier audit and how each gap was resolved
- `docs/delivery/KIRO_HANDOFF.md`: current state and rules for the next Kiro session

See `docs/README.md` for the full document index.

## Content integrity
Do not invent prices, testimonials, review quotes, statistics, experience years, guarantees, certifications, service areas, inclusions or business hours. The 5.0 / 27 Google rating is a manually maintained screenshot snapshot, not a live feed. Use approved cleaning imagery; never imply the AI-generated or stock images show Omni's actual staff or completed jobs.
