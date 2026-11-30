# Implementation Plan — Omni Home Service
**Version:** 2.0 | **Status:** Client-reference aligned redesign

## Phase 0 — Existing foundation
- [x] Public GitHub repository
- [x] React / TypeScript / Vite static architecture
- [x] Tailwind CSS and Lucide
- [x] GitHub Actions deployment workflow
- [x] Static prerender and SEO pipeline
- [x] Existing responsive homepage scaffold

## Phase 1 — Client discovery and content
- [x] Client-selected website reference recorded: https://urbanprodeepcleaning.com/
- [x] Original Omni logo supplied in conversation (repository asset still pending)
- [x] Four service categories extracted from client screenshots
- [x] Google listing URL recorded
- [x] Google screenshot snapshot recorded: 5.0 / 27 reviews
- [x] Phone, email and WhatsApp destination recorded
- [x] Commit original logo PNG and brand kit to public/assets/branding/ (30 Nov 2026)
- [ ] Confirm full service catalogue and inclusions
- [ ] Confirm operating hours and service areas
- [ ] Collect approved cleaning/team photos
- [ ] Confirm genuine testimonial use and pricing/quote policy
- [ ] Confirm final custom domain

## Phase 2 — Brand and UX redesign
- [x] Replace previous green/lime direction in project brief
- [x] Define logo-derived red / charcoal / white palette
- [x] Define cleaning-focused sitemap and user journeys
- [x] Integrate original Omni logo asset: header, footer, About, favicons, link preview, structured data (30 Nov 2026)
- [x] Move the four service illustrations to public/assets/services/ and show them on the service cards
- [x] Replace the green/lime styles with the red / charcoal / white palette site-wide
- [ ] Rebuild header and hero for cleaning services
- [ ] Add trust/value proposition and manual Google rating
- [ ] Build four photo-led service cards
- [ ] Rebuild About / why Omni / FAQ / contact / footer
- [ ] Add floating WhatsApp and mobile call actions
- [ ] Client review and approval

## Phase 3 — Content and polish
- [ ] Replace illustrative photos with approved/licensed images
- [ ] Finalize service copy with client
- [ ] Add gallery only if genuine photos are supplied
- [ ] Add testimonials only if genuine and approved
- [ ] Add confirmed service areas and hours only after verification
- [ ] Refine animations and hover/focus states

## Phase 4 — QA
- [ ] Run npm run typecheck
- [ ] Run npm run build
- [ ] Test 320, 375, 640, 768, 900, 1024 and 1440px widths
- [ ] Verify call, WhatsApp, email and Google profile links
- [ ] Check keyboard navigation, focus, contrast and tap targets
- [ ] Check image optimization, layout shifts and console errors
- [ ] Verify GitHub Actions deployment after redesign

## Phase 5 — Launch
- [ ] Client approves preview
- [ ] Purchase / confirm domain
- [ ] Configure GitHub Pages custom domain and DNS
- [ ] Verify HTTPS
- [ ] Update canonical URL and sitemap
- [ ] Final content and client sign-off

## Scope controls
No Google Places API, paid API billing, live rating sync, Cloudflare Worker, backend, database, booking, payment or CMS in v1. The 5.0 / 27 rating is manually maintained and links to the Google Business Profile.
