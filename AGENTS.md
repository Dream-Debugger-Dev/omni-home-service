# AI Coding Instructions — Omni Home Service

## Product direction (client-led, current)
Build a cleaning-services website for Omni Home Service, Hyderabad. The client selected https://urbanprodeepcleaning.com/ as the website reference and supplied cleaning-service screenshots plus the original Omni logo. Follow the reference's overall cleaning-business information architecture and service-card presentation, but create an original implementation. Do not copy its code, exact layout, text, photos, icons, branding or proprietary assets.

The client wants the business to be presented as a cleaning service, not a general home-maintenance provider. Remove unrelated workplace cleaning and home-maintenance positioning.

## Confirmed facts and source hierarchy
Use `src/config/business.ts` as the single source for business facts:
- Business name: Omni Home Service
- Email: omnihomeservice1@gmail.com
- Phone: 07842306364 / +91 78423 06364
- Location context: Hyderabad, Telangana, India
- Google Business Profile: https://maps.app.goo.gl/5rsidWr5NEthbYHBA
- Google search screenshot supplied 30 Nov 2026: 5.0 rating, 27 reviews, category House cleaning service, phone 07842306364. This is a screenshot snapshot, not a live feed. Display 5.0 and 27 only as manually maintained data, with a visible link to the Google profile. Do not claim live/synchronized ratings.
- Client confirmed the number supports WhatsApp.

Use the client-provided logo as the source of brand identity. The actual original PNG still needs to be committed to `public/assets/branding/`; do not recreate, trace or substitute it with an AI-generated logo. If the asset is unavailable in the working tree, ask for it rather than inventing a file.

## Service content supplied by client
The supplied reference screenshots show these four cleaning categories:
1. Sofa & Upholstery Cleaning — deep cleaning for sofas and upholstery; reference copy mentions dirt, stains and odours.
2. Kitchen Cleaning — reference copy mentions chimneys, sinks, cabinets and countertops.
3. Bathroom Cleaning — reference copy mentions dirt, grime, mould and hard-water stains.
4. Window Cleaning — reference copy mentions streak-free windows and glass.

Treat these as client-supplied reference categories and draft descriptions, not a complete confirmed catalogue. Confirm exact inclusions and service availability before launch. Do not add unrelated maintenance, pest control or workplace services without client approval.

## Brand direction
The supplied logo is red and black on white. Use a logo-led palette:
- Omni red: #EC080A (proposed sampled primary)
- Deep red: #97090C
- Charcoal: #171717
- White: #FFFFFF
- Soft blush: #FFF1F1
- Slate grey: #6B7280
Treat these as working design tokens derived from the provided logo; preserve the actual logo artwork and colors. Use red for primary actions and highlights, white/light surfaces for clarity, charcoal for text and selected dark sections. Do not use the previous forest-green / lime palette. WhatsApp's official green may be used only for the WhatsApp affordance, not as a core brand color.

## Required homepage direction
Create a polished cleaning-services homepage inspired by the supplied reference:
- Header with original logo and clear navigation; prominent Call and WhatsApp actions.
- Hero focused on home deep cleaning in Hyderabad, with a strong enquiry CTA.
- Trust/value points: “Skilled & Experienced Cleaning Experts”, “Exceptional Quality & Precision”, “Customer-Focused Service” (client-supplied wording).
- Google rating badge: 5.0 / 27 Google reviews, manually maintained, linking to the supplied Google profile. No API, billing, dynamic rating claim or backend.
- Four service cards: Sofa & Upholstery, Kitchen, Bathroom and Window Cleaning. Use appropriate cleaning photos; clearly treat stock/illustrative imagery as representative, not Omni job photos.
- Why choose us / process, about, genuine reviews only if supplied, gallery only if supplied, service areas only when confirmed, cleaning FAQs, contact CTA and footer.
- Floating WhatsApp action and mobile-friendly call/contact actions.

Do not copy the reference website verbatim. Match its purpose and broad section hierarchy while making an original Omni design.

## Static technology and hosting constraints
- React + TypeScript + Vite + Tailwind CSS v4.
- Lucide React icons.
- GitHub Actions deploys static `dist/` to GitHub Pages.
- Keep Vite `base: './'`.
- No paid API, Google Places API, backend, database, Cloudflare Worker, CMS, booking system or payment integration in this client-approved v1.
- Rating data is static configuration, not a live feed.
- Build-time pre-rendering in `scripts/prerender.mjs` is allowed; no runtime server is required.

## Content integrity
Never invent prices, testimonials, review quotes, ratings beyond the supplied 5.0 / 27 screenshot snapshot, experience years, certifications, guarantees, exact service areas, opening hours or service inclusions. The Google screenshot also shows “Open · Closes 11:30 PM”; do not publish business hours without client confirmation because hours can change.

## Engineering rules
- Keep business facts centralized in `src/config/business.ts`; page content in `src/data/`.
- Use semantic HTML, accessible labels, keyboard-operable controls, visible focus, readable contrast and touch-friendly targets.
- Respect `prefers-reduced-motion`.
- Optimize images; do not hotlink low-quality screenshots or use reference-site assets.
- Preserve the existing GitHub Pages and prerender setup.
- SEO metadata, canonical URL, structured data, sitemap and robots are generated at build time from the existing config/lib. Use confirmed facts only.
- Run `npm run typecheck` and `npm run build` before declaring implementation complete.

## Workflow
1. Pull latest `main`.
2. Read this file and the four core docs: `docs/product/PRD.md`, `docs/design/DESIGN_BRIEF.md`, `docs/engineering/SITE_NAVIGATION_FLOW.md`, `docs/delivery/IMPLEMENTATION_PLAN.md`.
3. Inspect current implementation before replacing it.
4. Update docs and content data to the client direction, then redesign the homepage.
5. Do not claim the logo asset is committed until it exists in `public/assets/branding/`.
6. Test build and responsive behaviour.

## Repository layout
- `src/config`: business and site configuration
- `src/data`: navigation, services, FAQs, page content
- `src/components`: reusable UI and layout
- `src/sections`: homepage sections
- `src/pages`: page composition
- `src/lib`: contact and SEO helpers
- `src/styles`: design tokens and partial styles
- `public/assets/branding`: original logo and approved brand variants
- `public/assets/images`: approved / licensed website imagery
- `docs`: project documentation
