# Product Requirements Document — Omni Home Service
**Version:** 2.1 (2 Dec 2026: the service list grew from 4 to 11 client-approved categories) | **Status:** Client-reference aligned draft | **Product:** Static cleaning-services marketing website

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
People in Hyderabad looking for deep cleaning of homes, offices and other properties, and for related cleaning services. Primary conversion actions: call, WhatsApp and email enquiry.

## 4. Scope — v1
### Included
- Single-page, mobile-first static website
- Original Omni logo and logo-derived visual theme
- Hero focused on professional deep cleaning (headline: the client's tagline "A clean home, a healthy home.")
- Trust/value proposition section
- Manual Google rating display linked to Google profile
- Eleven cleaning service cards for the client-approved categories (section 5), plus a closing "Not sure which service?" tile
- About / why choose us / enquiry process sections
- Optional gallery and testimonials only when genuine client assets are supplied
- FAQ, contact CTA, floating WhatsApp action, call and email links
- Basic SEO, social metadata, build-time prerendering and GitHub Pages deployment

### Not included
- Live Google rating API or automated review synchronization
- Google Places API, paid API usage or billing
- Backend, database, Cloudflare Worker or serverless functions
- Online booking, customer portal, payments or admin CMS
- Home maintenance, pest control or any cleaning service outside the 11 approved categories, unless the client approves them
- Fake reviews, fabricated stats or unverified guarantees

## 5. Client-approved cleaning categories (final list, 2 Dec 2026)
In the client's order. They are defined once in `src/data/services.ts`, which feeds the cards, hero, About, footer, page title and description, and structured data.
1. Carpet Cleaning
2. Kitchen Cleaning — draft description references chimneys, sinks, cabinets and countertops.
3. Bathroom Cleaning — draft description references dirt, grime, mould and hard-water stains.
4. Window Cleaning — draft description references streak-free windows and glass.
5. Sofa & Upholstery Cleaning — draft description references deep cleaning for dirt, stains and odours.
6. House Deep Cleaning
7. Office Deep Cleaning
8. Apartment Deep Cleaning
9. Villa Deep Cleaning
10. New Building Deep Cleaning
11. Shopping Mall Deep Cleaning

Items 2 to 5 use wording drafted from the client's reference screenshots (status `client-reference`; keep unchanged unless a correction is needed). Items 1 and 6 to 11 have neutral factual drafts that state only the service name; they are **pending client approval** (status `pending-client-approval` in `src/data/services.ts`) and must not gain inclusions or claims. Confirm exact service scope, inclusions, availability and wording with the client before launch.

Images: 4 of the 11 illustrations are supplied (items 2 to 5). The other 7 show a designed fallback tile until the client provides them (see `docs/ASSET-MANIFEST.md`).

## 6. Functional requirements
| ID | Requirement | Priority |
|---|---|---|
| FR-01 | Responsive single-page layout | Must |
| FR-02 | Header navigation to page sections | Must |
| FR-03 | Click-to-call link | Must |
| FR-04 | WhatsApp enquiry link | Must |
| FR-05 | Email enquiry link | Must |
| FR-06 | Eleven cleaning service cards in the client's order, each with a WhatsApp enquiry link that names the service | Must |
| FR-07 | Manual 5.0 / 27 Google rating display linked to listing | Must |
| FR-08 | FAQ accordion with accessible controls (no answer may promise a quote, price or service the client has not confirmed) | Should |
| FR-09 | SEO metadata and static prerender output | Must |
| FR-10 | GitHub Actions deployment to GitHub Pages | Must |
| FR-11 | One 4:3 picture frame for every service card; a service without an image shows a designed fallback tile, never a stock or unrelated picture | Must |
| FR-12 | Service grid of 4, 3, 2 and 1 columns that never leaves a short last row (11 cards plus a "Not sure which service?" tile) | Must |

## 7. Acceptance criteria
- Omni logo and red/black identity are used; previous green/lime identity is removed.
- Website clearly represents cleaning services, not general home maintenance.
- All 11 approved cleaning categories are represented, in the client's order, with consistent cards at every width.
- The page title, meta description and structured data name the same services as the page.
- Rating is clearly a manually maintained snapshot; no claim of live updates.
- Call, WhatsApp, email and Google profile links work.
- No invented review quotes, service claims, hours, prices or service areas.
- Mobile, tablet and desktop layouts have no horizontal overflow.
- `npm run typecheck` and `npm run build` pass.
- GitHub Pages deployment is verified after the redesign.

## 8. Pending client inputs
- Original logo PNGs are committed to `public/assets/branding/` and integrated (30 Nov 2026).
- Approved cleaning photos / team photos and image usage permission.
- Approval of the seven new service descriptions (carpet and the six property types), and exact inclusions and exclusions for each of the 11 services.
- Seven service illustrations: carpet, house, office, apartment, villa, new building, shopping mall (specification in `docs/ASSET-MANIFEST.md`; the footer strip on the new artwork reads "PROFESSIONAL CLEANING SERVICES").
- A new social cover banner, with suitable approved images: the current one lists only Sofa, Kitchen, Bathroom and Windows and stays until then. We do not create a replacement.
- Confirmed service areas and business hours.
- Genuine testimonials / review permission if testimonials are desired.
- Pricing or quote process, if it should be shown. The quote FAQ is removed from the site until the client confirms it.
- Confirmed domain name after purchase.
