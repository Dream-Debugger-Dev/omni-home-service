# Kiro Handoff — Omni Home Service

Status on 2 Dec 2026: the cleaning-services homepage is implemented, the brand assets are integrated, the audit gaps are closed, and the Services section covers the 11 client-approved categories. What remains is client input and client review (see "Remaining work"). Do not rebuild from scratch.

## Before coding
1. `git pull origin main`
2. Read `AGENTS.md`, `docs/product/PRD.md`, `docs/design/DESIGN_BRIEF.md`, `docs/engineering/SITE_NAVIGATION_FLOW.md` and `docs/delivery/IMPLEMENTATION_PLAN.md`.
3. Inspect the existing code and preserve the architecture, SEO prerender, contact helpers and GitHub Pages workflow.
4. Run `npm ci`, `npm run typecheck` and `npm run build` to establish a baseline.
5. The brand kit is committed under `public/assets/branding/` and integrated (`docs/ASSET-MANIFEST.md`). Do not recreate the logo; regenerate the web copies with `scripts/optimize-brand-assets.py` if an original changes.

## Current state (implemented)
Single page, section ids defined once in `src/data/navigation.ts`: `#top`, `#trust`, `#services`, `#why-omni`, `#about`, `#faq`, `#contact`, `#footer`.

- Header: original horizontal logo, five anchor links (Services, Why Omni, About, FAQs, Contact), Call and WhatsApp buttons; below 860 px a menu that holds the same links and both buttons.
- Hero: "A clean home, a healthy home." (the tagline printed on the client's logo), a line on deep cleaning in Hyderabad for the approved property types, Call and WhatsApp buttons, a compact Google rating chip, and a visual built from the supplied red brand mark with four of the services around it.
- Trust band: the three client-supplied statements, word for word, and the Google rating card (5.0, 27 reviews, "As of 30 Nov 2026"), linked to the Google profile. Data comes only from `src/data/googleRating.ts`.
- Services: eleven cards in the client's order plus a closing "Not sure which service?" tile, all driven by `src/data/services.ts` (the one place to add, rename or reorder a service, or to register an image). Four cards show the catalogue illustrations from `public/assets/services/`; the other seven show a designed fallback tile until the client supplies images (`docs/ASSET-MANIFEST.md`). WhatsApp enquiry links name the service, and the page notes that the images are illustrations, not photos of completed jobs. The hero, About, footer, page title, meta description and structured data are built from the same file.
- Why Omni: three numbered enquiry steps (`src/data/process.ts`). The business-card image was removed from this section.
- About, FAQ (answers stay in the HTML), contact section with Call, email and a WhatsApp card, footer with the Google profile link.
- Persistent contact action (`QuickContact`): a Call and WhatsApp dock on phones, a floating WhatsApp button on larger screens. It fades out while `#contact` or the footer is on screen and respects safe areas.
- Static prerender, SEO tags, structured data (no rating in it), sitemap, robots, favicons and link preview.

## Remaining work
- Client inputs: approval of the seven new descriptions (neutral drafts, `pending-client-approval` in `src/data/services.ts`; no inclusions or claims may be added) and exact inclusions and exclusions for the 11 services, the seven missing service illustrations (carpet, house, office, apartment, villa, new building, shopping mall; footer strip "PROFESSIONAL CLEANING SERVICES"), a social cover banner with suitable approved images (do not create one; the current cover lists four services and stays until then), service areas, business hours, the quote or pricing policy (the quote FAQ is removed until then; its original text is in the checklist), approved cleaning photos and usage rights, genuine testimonials with permission, the custom domain. `docs/product/CLIENT_CONTENT_CHECKLIST.md` lists them.
- Rules from the owner (2 Dec 2026): the four screenshot-based service descriptions stay unchanged unless a correction is necessary; the page title is "Deep Cleaning Services in Hyderabad | Omni Home Service"; nothing is pushed to `origin/main` without his explicit approval.
- When an image arrives: drop it in `public/assets/services/` and add one entry to `serviceImages` in `src/data/services.ts` (steps in `docs/ASSET-MANIFEST.md`).
- Add a gallery (`#gallery`) and reviews (`#reviews`) only when real client photos and testimonials arrive.
- Visual review on real phones, then client approval.
- After the domain is bought: set `website` in `src/config/business.ts`, then follow `docs/engineering/DOMAIN_SETUP.md`.

## Brand
- Primary red #EC080A
- Deep red #97090C
- Charcoal #171717
- White #FFFFFF
- Soft blush #FFF1F1
- Slate #6B7280
The forest/lime palette is gone from styles and docs. WhatsApp green is used only on WhatsApp controls.

## Rating and APIs
No Google Places API, paid billing, Cloudflare Worker, backend, database or dynamic rating sync. The static values 5.0 and 27 come from the supplied Google search screenshot and live in `src/data/googleRating.ts`. Always label them "Google rating", link to the Google profile, and never call them live. Do not put them in the structured data. The client updates them by hand when needed.

## Image rules
Use approved client photographs where available. If a preview needs more, use licensed representative cleaning imagery, clearly not presented as Omni's actual team or completed jobs. Never download or reuse photos from the reference website. Build image URLs with `assetUrl()`.

## Constraints
- React + TypeScript + Vite + Tailwind CSS v4.
- Preserve GitHub Pages `dist/` deployment, relative base `./`, and the prerender and SEO pipeline.
- Build with `npm run typecheck` and `npm run build`.
- No custom domain until the client purchases and confirms it.
- Do not invent services, prices, guarantees, testimonials, awards, certifications, years, service areas or business hours.

## Delivery
Test at mobile, tablet and desktop widths, summarize changed files, list missing client inputs, and do not claim deployment success until the GitHub Actions run is verified.
