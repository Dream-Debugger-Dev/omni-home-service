# Implementation Plan
## Omni Home Service — Delivery Roadmap

This is the single delivery checklist for the project (it replaces the former `DEVELOPMENT_PLAN.md`).

## Phase 0 — Project foundation
- [x] Create public GitHub repository
- [x] Select GitHub Pages-compatible stack
- [x] Add React / TypeScript / Vite scaffold
- [x] Add Tailwind CSS and Lucide dependencies
- [x] Add GitHub Actions workflow
- [x] Add business contact configuration
- [x] Add AI coding instructions and initial project documentation
- [x] Organize documentation into `docs/` topic folders and split the homepage into components, sections and data files
- [x] Commit `package-lock.json` and install with `npm ci` in CI for reproducible builds
- [x] Enable GitHub Pages with **GitHub Actions** as the source (repository Settings → Pages)
- [x] Verify the first successful deployment (run #29, 30 Nov 2026: https://dream-debugger-dev.github.io/omni-home-service/)

**Exit criteria:** Repository structure and static build pipeline are ready for local verification.

## Phase 1 — Requirements and client discovery
- [x] Draft PRD
- [x] Record known business contact details
- [x] Confirm the business number supports WhatsApp
- [x] Record the reference website (inspiration only): yoururbancleaning.com
- [ ] Confirm exact services and inclusions
- [ ] Confirm service coverage and operating hours
- [ ] Confirm pricing / quote process
- [ ] Collect approved photographs and genuine testimonials
- [ ] Confirm public address and social links if needed
- [ ] Confirm domain purchase and exact domain
- [ ] Confirm logo and brand preferences

**Exit criteria:** Client-approved content and brand inputs are available.

## Phase 2 — UX and design
- [x] Draft responsive design brief
- [x] Draft single-page site map and navigation flow
- [x] Establish proposed visual direction and design tokens
- [x] Create first responsive homepage concept
- [ ] Review mobile / tablet / desktop in browser
- [ ] Obtain client approval for visual direction
- [ ] Replace temporary wordmark and illustrative imagery after approval

**Exit criteria:** Client approves page structure and visual direction.

## Phase 3 — Website implementation
- [x] Header and responsive navigation
- [x] Hero section and primary CTA
- [x] Services overview
- [x] Approach / enquiry steps section
- [x] About section
- [x] FAQ accordion
- [x] Contact CTA and footer
- [ ] Confirm every section's final copy with client
- [ ] Add verified service detail pages only if scope requires
- [ ] Add approved gallery / testimonials only if supplied
- [ ] Refine interactions and motion
- [ ] Run accessibility and responsive QA

**Exit criteria:** All agreed v1 requirements are implemented and tested.

## Phase 3b — Search visibility and leads (see `docs/seo/SEO_STRATEGY.md`)
- [x] Pre-render the page to static HTML at build time
- [x] Generate title, description, canonical, social tags and preview image
- [x] Generate LocalBusiness, WebSite and FAQPage structured data from confirmed facts
- [x] Generate sitemap.xml and robots.txt
- [x] Add favicon, app icons and web manifest (temporary mark)
- [ ] Make Call and WhatsApp the primary actions, with a fixed action bar on phones
- [ ] Fix readability and accessibility findings (text size, contrast, focus ring, tap targets, menu Escape key, FAQ headings, skip link)
- [ ] Self-host fonts and replace hot-linked photos with optimized local images
- [ ] One page per confirmed service; locality pages for confirmed areas only
- [ ] Client sets up and verifies Google Business Profile
- [ ] Verify Google Search Console and Bing Webmaster Tools; submit the sitemap

## Phase 4 — Quality assurance
- [ ] Run npm run typecheck
- [ ] Run npm run build
- [ ] Test navigation anchors and contact links
- [ ] Test keyboard navigation and focus indicators
- [ ] Test at 320px, 375px, 640px, 768px, 900px, 1024px and 1440px widths
- [ ] Check image loading, layout shifts and console errors
- [ ] Check metadata and search preview
- [ ] Verify GitHub Actions deployment

**Exit criteria:** No release-blocking defects remain.

## Phase 5 — Domain and launch
- [ ] Purchase and confirm domain
- [ ] Configure GitHub Pages custom domain
- [ ] Configure DNS with registrar
- [ ] Verify HTTPS
- [ ] Update canonical URL, sitemap and robots.txt
- [ ] Add verified structured business data if appropriate
- [ ] Client final approval
- [ ] Publish and hand over

## Risks and dependencies
- Final domain is not yet known.
- Brand identity and logo are not approved.
- Service list, service areas and operating hours require client confirmation.
- Current remote images are illustrative placeholders.
- GitHub Pages settings and a successful production deployment still require verification.

## Change control
Any request for backend, booking, payment, CMS or dynamic customer functionality must be estimated and approved as a separate scope change.
