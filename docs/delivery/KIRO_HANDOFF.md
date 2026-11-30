# Kiro Handoff — Omni Home Service Redesign

## Goal
Redesign the existing website to match the client's chosen cleaning-services reference direction: https://urbanprodeepcleaning.com/. Use Omni's original logo and logo-derived red identity. The website must focus on cleaning services only.

## Before coding
1. `git pull origin main`
2. Read `AGENTS.md`, `docs/product/PRD.md`, `docs/design/DESIGN_BRIEF.md`, `docs/engineering/SITE_NAVIGATION_FLOW.md` and `docs/delivery/IMPLEMENTATION_PLAN.md`.
3. Inspect the existing code and preserve working architecture, SEO prerender, contact helpers and GitHub Pages workflow.
4. Run `npm ci`, `npm run typecheck` and `npm run build` to establish baseline.
5. The brand kit is committed under `public/assets/branding/` and integrated (see `docs/ASSET-MANIFEST.md`). Do not recreate the logo; regenerate web copies with `scripts/optimize-brand-assets.py` if an original changes.

## Current state
The current homepage is an earlier forest-green editorial home-services concept. It is not the approved direction and needs a substantial visual/content redesign. Reuse the React/Vite static architecture, SEO pipeline, contact helpers and deployment workflow. Do not just change colors while retaining unrelated content.

## Required new homepage
1. Header with original Omni logo, navigation, Call and WhatsApp.
2. Hero focused on home deep cleaning in Hyderabad.
3. Three client-supplied value points: Skilled & Experienced Cleaning Experts; Exceptional Quality & Precision; Customer-Focused Service.
4. Google rating badge: 5.0 / 27 reviews, manually maintained, linking to https://maps.app.goo.gl/5rsidWr5NEthbYHBA. Never describe it as live.
5. Four service cards with relevant photos:
   - Sofa & Upholstery Cleaning
   - Kitchen Cleaning
   - Bathroom Cleaning
   - Window Cleaning
6. Why choose Omni / enquiry process.
7. About section.
8. Optional gallery and testimonials only if genuine client assets are provided.
9. Cleaning FAQ.
10. Contact CTA, footer, floating WhatsApp and mobile call action.

Use client screenshot descriptions as draft copy, and flag exact service scope for client confirmation. Do not invent services, prices, guarantees, testimonials, awards, certifications, years, service areas or business hours.

## Brand
- Primary red #EC080A
- Deep red #97090C
- Charcoal #171717
- White #FFFFFF
- Soft blush #FFF1F1
- Slate #6B7280
Remove forest/lime palette from all active styles and docs. WhatsApp green may be used only for the WhatsApp control.

## Rating and APIs
No Google Places API, paid billing, Cloudflare Worker, backend, database or dynamic rating sync. Use static values 5.0 and 27 from the supplied Google search screenshot, keep them in one data/config source, link to Google profile and label as Google rating. Client will manually update later if needed.

## Image rules
Use approved client photographs where available. If unavailable for preview, use licensed representative cleaning imagery, clearly not presented as Omni's actual team or completed jobs. Never download or reuse photos from the reference website.

## Constraints
- React + TypeScript + Vite + Tailwind CSS v4.
- Preserve GitHub Pages `dist/` deployment, relative base `./`, existing prerender and SEO pipeline.
- Build with `npm run typecheck` and `npm run build`.
- No custom domain until the client purchases/confirms it.
- Logo integration is done and verified (30 Nov 2026). Keep image URLs document-relative through `assetUrl()`.

## Delivery
Implement the redesign, test at mobile/tablet/desktop widths, summarize changed files, list any missing client assets, and do not claim deployment success until the GitHub Actions run is verified.
