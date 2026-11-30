# Implementation Plan — Omni Home Service
**Version:** 2.1 | **Updated:** 30 November 2026 | **Status:** Core asset integration complete; homepage audit gaps remain

## Phase 0 — Foundation
- [x] Public GitHub repository
- [x] React / TypeScript / Vite / Tailwind CSS v4
- [x] GitHub Actions deployment workflow
- [x] Static prerender and SEO pipeline
- [x] Responsive single-page homepage architecture

## Phase 1 — Client discovery and content
- [x] Client-selected reference recorded: https://urbanprodeepcleaning.com/
- [x] Original Omni logo and brand kit committed
- [x] Four client-supplied cleaning categories recorded
- [x] Google Business Profile link and manual 5.0 / 27 screenshot snapshot recorded
- [x] Phone, email and WhatsApp destination confirmed
- [ ] Confirm exact service inclusions / exclusions
- [ ] Confirm service areas and operating hours
- [ ] Obtain approved cleaning/team photos and usage rights
- [ ] Confirm genuine testimonial use and quote/pricing policy
- [ ] Confirm custom domain

## Phase 2 — Brand and asset integration
- [x] Logo-derived red / charcoal / white design tokens
- [x] Original logo assets committed to public/assets/branding/
- [x] Web-sized optimized brand assets generated
- [x] Four service catalogue illustrations moved to public/assets/services/
- [x] Favicons and social preview assets generated
- [x] Header, footer, About and hero use Omni brand assets
- [x] Service cards use the four catalogue illustrations
- [x] Illustration disclosure is present
- [ ] Review whether the business-card image belongs in the approach section

## Phase 3 — Homepage implementation
- [x] Cleaning-focused hero with Call and WhatsApp CTAs
- [x] Four cleaning service cards
- [x] About section
- [x] Enquiry / approach section
- [x] Cleaning FAQ section
- [x] Contact section with Call, WhatsApp and Email
- [x] Footer with contact and Google profile links
- [ ] Add the three client-supplied trust/value points as a visible section
- [ ] Display manual 5.0 / 27 Google rating prominently near hero/trust section
- [ ] Add accessible floating WhatsApp contact action
- [ ] Add prominent WhatsApp action in header / mobile navigation
- [ ] Add mobile call affordance if it does not obscure content
- [ ] Align navigation anchors and contact navigation

## Phase 4 — Technical and visual QA
- [x] GitHub Pages workflow exists; latest inspected run #51 succeeded for its commit
- [x] Vite base is relative (./)
- [x] index.html favicon and manifest paths changed to relative paths in commit a5d920f
- [ ] Run clean npm ci
- [ ] Run npm run typecheck
- [ ] Run npm run build
- [ ] Inspect prerendered head metadata and generated sitemap / robots
- [ ] Verify all local asset URLs on the GitHub Pages project path
- [ ] Test 320, 375, 640, 768, 900, 1024 and 1440px widths
- [ ] Verify call, WhatsApp, email and Google profile links
- [ ] Check keyboard navigation, focus, contrast, reduced motion and touch targets
- [ ] Inspect live deployment and browser console after the next code update

## Phase 5 — Client review and launch
- [ ] Client approves content and visual direction
- [ ] Replace illustrations with approved/licensed cleaning photos if supplied
- [ ] Confirm services, areas, hours and quote policy
- [ ] Add genuine testimonials only with client permission
- [ ] Confirm/purchase custom domain and configure DNS
- [ ] Verify HTTPS, canonical URL, sitemap and Search Console

## Scope guardrails
Static v1 only. No Google Places API, live rating sync, paid APIs, backend, database, Worker, booking, payments, CMS or customer portal. Do not add unapproved home-maintenance, pest-control or workplace services.

See docs/delivery/REPO_AUDIT_2026-11-30.md for the source-based audit and docs/delivery/KIRO_AUDIT_FIX_PROMPT.md for the next implementation task.