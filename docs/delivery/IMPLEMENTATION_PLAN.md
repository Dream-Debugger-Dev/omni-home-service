# Implementation Plan — Omni Home Service
**Version:** 3.0 | **Updated:** 8 December 2026 | **Status:** Homepage rebuilt to the reference site's twelve-section flow with the visual asset pack (commits `8209262`, `842582f`, `7c2cdb2` and the documentation commit); client review and the inputs listed under Phase 1 pending. Release record: Phase 6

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
- [x] Final list of 11 client-approved service categories recorded (2 Dec 2026; supersedes the four and lifts the earlier "no workplace cleaning" rule for office, apartment, villa, new-building and shopping-mall deep cleaning)
- [x] Google Business Profile link and manual 5.0 / 27 screenshot snapshot recorded
- [x] Phone, email and WhatsApp destination confirmed
- [ ] Confirm exact service inclusions / exclusions for the 11 services, and approve or replace the draft descriptions (seven state only the service name)
- [x] The 7 missing service illustrations: stood in for by the owner's AI-generated visual pack (7 Dec 2026), which covers all 11 services
- [ ] Client approves the AI-generated imagery, or supplies real photographs or artwork to replace it (specification in `docs/ASSET-MANIFEST.md`)
- [ ] Client confirms the three trust statements are their own and true for Omni (they match the reference site's hero labels word for word)
- [ ] Client confirms the header button wording ("Call to book"; there is no online booking)
- [ ] Real statistics only with evidence; the About story and team photos
- [ ] Supply a social cover banner that covers all 11 services (the supplied one lists four)
- [ ] Confirm service areas and operating hours
- [ ] Obtain approved cleaning/team photos and usage rights
- [ ] Confirm genuine testimonial use and quote/pricing policy (the quote FAQ is removed until then)
- [ ] Confirm custom domain

## Phase 2 — Brand and asset integration
- [x] Logo-derived red / charcoal / white design tokens
- [x] Original logo assets committed to public/assets/branding/
- [x] Web-sized optimized brand assets generated (`scripts/optimize-brand-assets.py`)
- [x] Four service catalogue illustrations moved to public/assets/services/
- [x] Favicons and social preview assets generated
- [x] Header, footer, About and hero use Omni brand assets
- [x] Service cards use the catalogue illustrations where supplied (4 of 11), with the illustration disclosure; the other 7 show a designed fallback tile (2 Dec 2026)
- [x] Business-card image removed from the Why Omni section (1 Dec 2026); replaced by three numbered enquiry steps

## Phase 2b — Visual asset pack (7 Dec 2026)
- [x] 12 files (11 service images, one transparent hero model) inspected: sizes, ratios, alpha, the titles painted into the images; merged into `public/images/` by copying, hashes verified, nothing overwritten
- [x] `scripts/optimize-visual-assets.py`: WebP copies at 480 / 960 px (services) and 540 / 810 / 1086 px (hero model), PSNR gate of 30 dB (lowest 32.4 dB); `srcset` and `sizes` through `BrandImage` and `assetSrcSet()`
- [x] All 11 service cards use the pack pictures (4:3, `object-fit: contain`); the client's four catalogue PNGs stay in `public/assets/services/` and can be restored with the `file` option
- [x] The hero model: decorative, never cropped, loaded eagerly with high priority, shirt unbranded
- [x] Visible AI-generated disclosure: hero caption, services note, gallery tags and note tile, About note (`imageDisclosure`, `src/config/visuals.ts`)
- [x] Image URLs through `assetUrl()` (the pack's root-absolute paths would 404 on the Pages project path)

## Phase 3 — Homepage implementation
Items marked (superseded) were built on 30 Nov to 2 Dec 2026 and replaced by Phase 3b.
- [x] Cleaning-focused hero with Call and WhatsApp CTAs
- [x] Four cleaning service cards (first version)
- [x] Eleven cleaning service cards in the client's order from one data file (`src/data/services.ts`), one 4:3 picture frame each, with a closing "Not sure which service?" tile so the grid is 12 tiles (2 Dec 2026; replaces the four-card version). Columns: 4 from 1180 px, 3 from 900 px, 2 from 640 px, compact rows below 640 px
- [x] Hero, About, contact, top bar, footer, page title, meta description and structured data (one `Service` node each) built from the same service data
- [x] About section
- [x] Why Omni / enquiry steps section (`#why-omni`)
- [x] Cleaning FAQ section (answers stay in the HTML)
- [x] Contact section with Call, WhatsApp and Email
- [x] Footer with contact and Google profile links
- [x] (superseded) Trust section with the three client-supplied statements, word for word (`#trust`); the statements are now in the hero and About
- [x] Manual 5.0 / 27 Google rating, dated, linked, not live (a hero tile and a statistics-band tile since 7 Dec 2026)
- [x] Floating WhatsApp action (screens wider than 680 px)
- [x] Call and WhatsApp in the header and in the mobile menu
- [x] Mobile Call + WhatsApp dock (680 px and below), hidden while Contact or the footer is on screen
- [x] Canonical section ids (`src/data/navigation.ts`) and a Contact navigation link
- [x] Gallery and testimonials sections built (Phase 3b); they switch to real content only when the client supplies approved photos and testimonials

## Phase 3b — Reference-layout rework (7 Dec 2026)
Plan and measurements: `docs/design/REFERENCE_LAYOUT_ANALYSIS.md`. The owner approved the plan and its seven decisions on 7 Dec 2026.
- [x] Reference site rendered at 1440, 390 and 820 px; section order, columns, element positions and animation measured (structure only; nothing copied)
- [x] Claims and overlap audit; the reference's numbers and claims excluded; the shared trust wording flagged for the client
- [x] Batch A (`8209262`): visual pack integration, section ids (`top`, `benefits`, `services`, `about`, `ticker`, `cta`, `gallery`, `stats`, `testimonials`, `why-omni`, `faq`, `contact`, `footer`), header (Home, About, Services, Contact; "Call to book" and WhatsApp), footer (quick links, all services, contact), services in three columns
- [x] Batch B (`842582f`): hero in three zones (copy, model, statistics and enquiry form); `EnquiryForm` (no backend) in the hero and the contact section; contact card; benefits; call-to-action banner; WhatsApp and Phone icon buttons on every service card; the real WhatsApp glyph on every WhatsApp control; hero orbit chips and large mark retired
- [x] Batch C (`7c2cdb2`): About with a 2 × 2 collage; moving ticker with a pause control; "Service gallery" with an Illustration tag on every tile and a note tile; statistics band of confirmed facts; testimonials slot (renders nothing while empty); how-it-works as a light section; footer and statistics as rounded "sheets"
- [x] Batch D: documentation (PRD, design brief, design system, wireframe, reference analysis, navigation flow, component architecture, SEO strategy, asset manifest, README, AGENTS.md, handoff, checklist, this plan), the audit addendum and the QA below
- [ ] Client review of the new layout; replace AI imagery with approved photos when supplied

## Phase 4 — Technical and visual QA (run 1 Dec 2026)
Phases 4 and 4b record the checks run on the earlier builds (1 and 2 Dec 2026), whose layout has since changed; Phase 4c covers the current build.
Automated checks used headless Chrome (device emulation), not physical phones.
- [x] `npm ci` (89 packages), `npm run typecheck` and `npm run build`: all exit 0 in the workspace
- [x] The same three from a clean checkout of commit `a8456b5` (no `node_modules`, no `dist`): all exit 0; the asset and SEO checks pass on that output
- [x] Prerendered `dist/index.html`: head metadata, canonical, Open Graph and Twitter tags, JSON-LD (no rating in it), `sitemap.xml` and `robots.txt` inspected
- [x] Icon, manifest and image paths are document-relative; no root-relative paths in `dist`
- [x] All 25 local asset references resolve with exact case; `width`/`height` attributes match the files; no external image hosts
- [x] Whole site served only under `/omni-home-service/` (everything else 404): 0 failed requests, 0 console errors, all images load, logo aspect ratios correct, white logo only on dark and colour logos only on light
- [x] 320, 375, 640, 768, 900, 1024 and 1440 px: no horizontal overflow, header fits (also swept every 20 px from 681 to 1500), correct section ids, nav targets exist, dock shown on phones and floating button on wider screens, hidden while Contact or the footer is on screen (checked at 20+ scroll positions per width), no control covered by the dock
- [x] Contrast: 0 failures at those seven widths; no text under 12 px
- [x] Call (`tel:+917842306364`), WhatsApp (`wa.me/917842306364`), email and Google profile links verified; every `target=_blank` link has `rel=noopener`
- [x] Keyboard: visible 3 px focus ring on every tab stop checked; the phone menu opens, closes on Escape and on link click, with `aria-expanded` and `aria-controls`; the FAQ toggles with correct `aria-controls`
- [x] Reduced motion: animations off (checked at 375 and 1440 px); with motion on, service cards end fully visible
- [x] Layout shift while loading and scrolling: CLS 0.0000 at 375 and 1440 px
- [x] Screenshots inspected by eye at 375 px and 1440 px
- [x] GitHub Actions run #56 for `a8456b5`: build and deploy both succeeded. Live site: 0 failed requests, 0 console errors, all images load, icons and manifest resolve, and the trust section, rating, quick contact, `#why-omni` and Contact link are present (checked in headless Chrome at 375 and 1440 px)
- [ ] Check on real phones (iOS Safari and Android Chrome), including the bottom dock and safe areas

Known measurement artefacts, not defects: the service-card links measure 43 px while their card is still at scale .97 before it slides into view (layout height is 44 px), and the rotating dashed hero ring reports a bounding box past the viewport edge but is clipped.

## Owner decisions (2 Dec 2026)
After the 11-service build was reviewed, the owner decided:
1. The seven new service descriptions stay neutral factual drafts, marked pending client approval (`descriptionStatus` in `src/data/services.ts`). No inclusions or claims are invented.
2. The four screenshot-based descriptions stay unchanged.
3. No new social cover is created. It stays pending until the client provides suitable approved images.
4. The footer strip on the seven new service artworks reads "PROFESSIONAL CLEANING SERVICES". The supplied four keep their baked-in "PROFESSIONAL HOME DEEP CLEANING" (client artwork, not edited).
5. The quote FAQ is removed until the client confirms its quotation policy (original text kept in `docs/product/CLIENT_CONTENT_CHECKLIST.md`).
6. Phone thumbnails stay compact, and no service name depends on text inside an image: each name is the card's own heading.
7. The page title is "Deep Cleaning Services in Hyderabad | Omni Home Service", which represents all 11 categories.
8. Nothing is pushed to `origin/main` until the owner approves it.

## Phase 4b — Services expansion QA (2 Dec 2026)
Run on the final build (re-run after the decisions above), served only under `/omni-home-service/`. Headless Chrome with device emulation, not physical phones.
- [x] `npm run typecheck` and `npm run build`: exit 0
- [x] Asset check: 25 distinct local references resolve with exact case, sizes match; only the 4 supplied service illustrations are referenced (the 7 fallback tiles are CSS and SVG, no files)
- [x] Prerendered HTML: title (55 characters) and description (148 characters) as in `docs/seo/SEO_STRATEGY.md`; JSON-LD holds `LocalBusiness`, 11 `Service` nodes in the client's order (names only), `WebSite` and `FAQPage` (two questions, none about a quote), and no rating, review, price, hours or street address; 11 service cards, the closing tile, 4 illustrations and 7 fallback tiles are in the HTML; no "quote" wording and none of the internal description-status text anywhere in the page
- [x] Phone widths (320, 375, 639): all 33 service names are real heading text, at least 18 px, at least 17.9:1 contrast, clear of the thumbnail and the icon badge, and the longest wraps to 3 lines (Sofa & Upholstery Cleaning at 320 px)
- [x] Services layout at 320, 375, 639, 640, 768, 899, 900, 1024, 1179, 1180 and 1440 px (the edges of every breakpoint): columns 1, 1, 1, 2, 2, 2, 3, 3, 3, 4, 4 as designed; every row full; cards in a row equal in width and height; 4:3 frames; no horizontal overflow and nothing clipped inside a card; the 4 illustrations loaded and fitted with `contain`; 7 fallback tiles with the icon inside the tile; every WhatsApp link names its service, has `target=_blank` and `rel=noopener`, and is at least 44 px tall; the hero chips sit inside the hero visual in their original order
- [x] Regression run (nav, jump links, header fit and bottom dock or floating WhatsApp at the seven audit widths, rating badge, reduced motion, layout shift): all passed; CLS 0.0000 at 375 and 1440 px
- [x] Audit run at 320, 375, 640, 768, 900, 1024 and 1440 px: no horizontal overflow, no text under 12 px, 0 contrast failures, 0 console problems, no broken in-page links, heading order h1, h2, then one h3 per service
- [x] Screenshots inspected by eye at 375, 768, 1024 and 1440 px
- [ ] Check on real phones, as in Phase 4

## Phase 4c — Reference-layout QA (8 Dec 2026)
Run on the final code (commit `7c2cdb2`) served only under `/omni-home-service/`. Headless Chrome with device emulation on Windows: **not physical phones, and Chrome only (no Safari or Firefox)**. Full record and method: `docs/delivery/LAYOUT_REWORK_AUDIT_2026-12-07.md`.
- [x] `npm ci`, `npm run typecheck` and `npm run build` in the workspace: all exit 0
- [x] Asset check (every reference resolves, exact case, no pack PNG original loaded) and structure and SEO check of the built HTML (including section order, the three disclosure notes, ticker, gallery, statistics, no testimonials section, none of the reference's numbers): all passed
- [x] Section checks at 15 widths from 320 to 1440 px (About, ticker, gallery, statistics, how-it-works, FAQ, footer sheet): no problems; no horizontal overflow; no text under 12 px
- [x] Ticker: moves; stops with the keyboard; Play works while focused and hovered; hover pause; reduced motion gives a still, wrapped list with no button
- [x] Reference layout at 10 widths and the enquiry forms (hero and contact, desktop and phone): no problems; validation, hand-off links and honest status wording verified
- [x] Services grid at 11 widths: 3, 2 and 1 columns, every row full; phone names at least 18 px and 17.9:1
- [x] Navigation, dock, reduced motion and layout shift at seven widths: all passed; CLS 0.0000 at 375 and 1440 px
- [x] Audit at seven widths: 0 overflowing elements, 0 text under 12 px, 0 contrast failures, 0 touch targets under 44 px, no broken anchors, 0 console problems
- [x] Header fits at every width from 681 to 1500 px
- [x] Visitor-style load under the project path: no failed request, no console error, every image loads
- [x] Scratch build with sample data: "Recent work" and the testimonials section both compile and render
- [x] Screenshots inspected by eye at 1440, 1024 and 390 px (about, ticker, call-to-action, gallery, statistics, how-it-works, FAQ, contact, footer)
- [x] Clean checkout of commit `f7429aa` (the documentation commit on top of the code commit `7c2cdb2`; `git archive`, no `node_modules`, no `dist`): `npm ci`, `npm run typecheck` and `npm run build` all exit 0; the asset and SEO checks pass on that output; its `dist` (78 files) is byte-identical to the workspace build (SHA-256 of every file)
- [x] Every relative import in `src/` matches its file name exactly (194 checked), so the case-sensitive Linux build in GitHub Actions cannot fail on a case mismatch
- [ ] Check on real phones (iOS Safari and Android Chrome) and in Safari and Firefox

## Phase 5 — Client review and launch
- [ ] Client approves content and visual direction
- [ ] Replace the AI-generated pictures with approved cleaning photos if supplied, or get the client's written approval to keep them
- [ ] Confirm services, areas, hours and quote policy (the quote FAQ is removed until the client confirms it)
- [ ] Client approves the seven new service descriptions; set their `descriptionStatus` to `client-approved`
- [ ] Add genuine testimonials only with client permission
- [ ] Confirm/purchase custom domain and configure DNS
- [ ] Verify HTTPS, canonical URL, sitemap and Search Console

## Phase 6 — Release (8 Dec 2026)
- [x] The owner reviewed the build on localhost and approved pushing and deploying once the work was finished
- [x] Pushed to `origin/main` as a fast-forward, `d721bd5` to `f7429aa` (four commits: `8209262`, `842582f`, `7c2cdb2`, `f7429aa`), all authored as Anshik Kewat <anshikkewat25@gmail.com>
- [x] GitHub Actions run #59 for `f7429aa`: the build and deploy jobs both succeeded
- [x] Live site checked at https://dream-debugger-dev.github.io/omni-home-service/ the same day: `index.html` is byte-identical to the local build, and the 31 files it references plus `sitemap.xml`, `robots.txt`, `favicon.ico` and `site.webmanifest` are served with identical bytes; a visitor-style load had no failed request, no console error and every image loaded; the section, ticker, reference-layout and enquiry-form checks passed on the live URL at 375, 768, 900, 1100 and 1440 px (headless Chrome emulation)
- [ ] Check on real phones, Safari and Firefox; client review of the live site

## Scope guardrails
Static v1 only. No Google Places API, live rating sync, paid APIs, backend, database, form-handling service, Worker, booking, payments, CMS or customer portal. The enquiry form only hands a message to WhatsApp or the visitor's email app. Do not add services outside the 11 client-approved categories (for example home maintenance or pest control) without client approval.

See `docs/delivery/REPO_AUDIT_2026-11-30.md` for the first audit and its resolution table, `docs/delivery/LAYOUT_REWORK_AUDIT_2026-12-07.md` for the 7 to 8 Dec 2026 rework, and `docs/delivery/KIRO_HANDOFF.md` for the current state.
