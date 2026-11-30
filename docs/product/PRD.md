# Product Requirements Document — Omni Home Service
**Version:** 2.0 | **Status:** Client-reference aligned draft | **Product:** Static cleaning-services marketing website

## 1. Goal
Create a responsive, professional cleaning-services website for Omni Home Service in Hyderabad. The client wants the overall kind of service-focused website shown at https://urbanprodeepcleaning.com/, with Omni's own original logo, identity and content. The reference is inspiration for purpose and information hierarchy, not an asset or code source.

## 2. Confirmed business information
- Business: Omni Home Service
- Email: omnihomeservice1@gmail.com
- Phone: 07842306364
- WhatsApp: confirmed on the same phone number
- Location context: Hyderabad, Telangana, India
- Google Business Profile: https://maps.app.goo.gl/5rsidWr5NEthbYHBA
- Google result screenshot supplied 30 Nov 2026: 5.0 rating, 27 reviews, category “House cleaning service”. This is a manually maintained snapshot, not a live API feed.
- Hosting: GitHub Pages from public repository Dream-Debugger-Dev/omni-home-service
- Custom domain: not yet purchased / confirmed

## 3. Audience and primary actions
People in Hyderabad looking for home deep cleaning and related cleaning services. Primary conversion actions: call, WhatsApp and email enquiry.

## 4. Scope — v1
### Included
- Single-page, mobile-first static website
- Original Omni logo and logo-derived visual theme
- Hero focused on home deep cleaning
- Trust/value proposition section
- Manual Google rating display linked to Google profile
- Cleaning service cards based on the client's supplied screenshots
- About / why choose us / enquiry process sections
- Optional gallery and testimonials only when genuine client assets are supplied
- FAQ, contact CTA, floating WhatsApp action, call and email links
- Basic SEO, social metadata, build-time prerendering and GitHub Pages deployment

### Not included
- Live Google rating API or automated review synchronization
- Google Places API, paid API usage or billing
- Backend, database, Cloudflare Worker or serverless functions
- Online booking, customer portal, payments or admin CMS
- Other home maintenance, pest-control or workplace services unless client approves them
- Fake reviews, fabricated stats or unverified guarantees

## 5. Client-supplied cleaning categories
The screenshots show:
1. Sofa & Upholstery Cleaning — draft description references deep cleaning for dirt, stains and odours.
2. Kitchen Cleaning — draft description references chimneys, sinks, cabinets and countertops.
3. Bathroom Cleaning — draft description references dirt, grime, mould and hard-water stains.
4. Window Cleaning — draft description references streak-free windows and glass.

These are the four categories visible in the supplied material. Confirm exact service scope, availability and copy with the client before launch.

## 6. Functional requirements
| ID | Requirement | Priority |
|---|---|---|
| FR-01 | Responsive single-page layout | Must |
| FR-02 | Header navigation to page sections | Must |
| FR-03 | Click-to-call link | Must |
| FR-04 | WhatsApp enquiry link | Must |
| FR-05 | Email enquiry link | Must |
| FR-06 | Four cleaning service cards | Must |
| FR-07 | Manual 5.0 / 27 Google rating display linked to listing | Must |
| FR-08 | FAQ accordion with accessible controls | Should |
| FR-09 | SEO metadata and static prerender output | Must |
| FR-10 | GitHub Actions deployment to GitHub Pages | Must |

## 7. Acceptance criteria
- Omni logo and red/black identity are used; previous green/lime identity is removed.
- Website clearly represents cleaning services, not general home maintenance.
- Four supplied cleaning categories are represented.
- Rating is clearly a manually maintained snapshot; no claim of live updates.
- Call, WhatsApp, email and Google profile links work.
- No invented review quotes, service claims, hours, prices or service areas.
- Mobile, tablet and desktop layouts have no horizontal overflow.
- `npm run typecheck` and `npm run build` pass.
- GitHub Pages deployment is verified after the redesign.

## 8. Pending client inputs
- Original logo PNGs are committed to `public/assets/branding/` and integrated (30 Nov 2026).
- Approved cleaning photos / team photos and image usage permission.
- Exact service list, inclusions and exclusions.
- Confirmed service areas and business hours.
- Genuine testimonials / review permission if testimonials are desired.
- Pricing or quote process, if it should be shown.
- Confirmed domain name after purchase.
