# Product Requirements Document — Omni Home Service
**Version:** 3.0 (7 Dec 2026: the homepage follows the reference site's twelve-section flow and uses the visual asset pack; 2 Dec 2026: the service list grew from 4 to 11 client-approved categories) | **Status:** Implemented locally, awaiting client review | **Product:** Static cleaning-services marketing website

## 1. Goal
Create a responsive, professional cleaning-services website for Omni Home Service in Hyderabad. The client wants the overall kind of service-focused website shown at https://urbanprodeepcleaning.com/, with Omni's own original logo, identity and content. The reference sets the **order of the sections and where elements sit**; it is not an asset, wording, number or code source (`docs/design/REFERENCE_LAYOUT_ANALYSIS.md`).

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
- The twelve sections of the reference flow, in its order (section 5)
- Hero focused on professional deep cleaning (headline: the client's tagline "A clean home, a healthy home."), with a transparent model image, statistics and a short enquiry form
- Manual Google rating display linked to the Google profile
- Eleven cleaning service cards for the client-approved categories (section 6), plus a closing "Not sure which service?" tile
- Enquiry form that hands the message to WhatsApp or the visitor's email app (no backend)
- Moving ticker, call-to-action banner, "Service gallery" of labelled illustrations, a statistics band of confirmed facts
- Testimonials and project photos only when genuine client assets are supplied (the sections exist and stay hidden or in their illustration mode until then)
- FAQ, contact section, floating WhatsApp action, call and email links
- Basic SEO, social metadata, build-time prerendering and GitHub Pages deployment

### Not included
- Live Google rating API or automated review synchronization
- Google Places API, paid API usage or billing
- Backend, database, form-handling service, Cloudflare Worker or serverless functions
- Online booking, customer portal, payments or admin CMS
- Home maintenance, pest control or any cleaning service outside the 11 approved categories, unless the client approves them
- Fake reviews, fabricated stats, invented experience figures or unverified guarantees

## 5. Page structure (7 Dec 2026)
In order: header; hero (`#top`); benefits (`#benefits`); services (`#services`); about (`#about`); moving ticker (`#ticker`); call-to-action banner (`#cta`); gallery (`#gallery`); statistics (`#stats`); testimonials (`#testimonials`, hidden until genuine ones exist); how an enquiry works (`#why-omni`); FAQ (`#faq`); contact (`#contact`); footer (`#footer`). Details per section: `docs/design/HOMEPAGE_WIREFRAME.md`.

## 6. Client-approved cleaning categories (final list, 2 Dec 2026)
In the client's order. They are defined once in `src/data/services.ts`, which feeds the cards, gallery, ticker, enquiry form, hero, About, footer, page title and description, and structured data.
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

Images: all 11 cards show the AI-generated, illustrative images of the visual asset pack (7 Dec 2026), which replace the seven that were missing. The client's own four catalogue illustrations stay in `public/assets/services/` and can be restored (`docs/ASSET-MANIFEST.md`). The client has not yet approved AI-generated imagery.

## 7. Functional requirements
| ID | Requirement | Priority |
|---|---|---|
| FR-01 | Responsive single-page layout | Must |
| FR-02 | Header navigation (Home, About, Services, Contact) to page sections, with Call and WhatsApp buttons | Must |
| FR-03 | Click-to-call link | Must |
| FR-04 | WhatsApp enquiry link | Must |
| FR-05 | Email enquiry link | Must |
| FR-06 | Eleven cleaning service cards in the client's order, each with WhatsApp and Phone icon buttons (the WhatsApp message names the service) | Must |
| FR-07 | Manual 5.0 / 27 Google rating display linked to the listing, dated, never called live | Must |
| FR-08 | FAQ accordion with accessible controls (no answer may promise a quote, price or service the client has not confirmed) | Should |
| FR-09 | SEO metadata and static prerender output | Must |
| FR-10 | GitHub Actions deployment to GitHub Pages | Must |
| FR-11 | One 4:3 picture frame for every service card; a service without an image shows a designed fallback tile, never a stock or unrelated picture | Must |
| FR-12 | Service grid of 3, 2 and 1 columns that never leaves a short last row (11 cards plus a "Not sure which service?" tile) | Must |
| FR-13 | Hero with copy, Call and WhatsApp, three trust points, a model image that is never cropped, statistics and a short enquiry form, in three zones that stack on small screens | Must |
| FR-14 | Enquiry form (hero and contact) that builds a message and opens WhatsApp or the visitor's email app; it validates name and phone, labels every field, and never claims anything was sent | Must |
| FR-15 | Moving ticker of the approved service names, with a pause control and a still version for reduced motion | Should |
| FR-16 | Gallery labelled "Service gallery" with an "Illustration" tag on every AI-generated image and a note saying what the images are; "Recent work" only with approved project photos | Must |
| FR-17 | Statistics band limited to confirmed facts; no invented counts, years or rates | Must |
| FR-18 | Testimonials section that renders nothing until genuine, approved entries exist | Must |
| FR-19 | Visible disclosure wherever AI-generated images appear (hero caption, services, gallery, About) | Must |

## 8. Acceptance criteria
- Omni logo and red/black identity are used; previous green/lime identity is removed.
- Website clearly represents cleaning services, not general home maintenance.
- The section order matches the reference flow, and no reference text, number, claim, image or code is used (`docs/design/REFERENCE_LAYOUT_ANALYSIS.md`, section 5).
- All 11 approved cleaning categories are represented, in the client's order, with consistent cards at every width.
- The page title, meta description and structured data name the same services as the page.
- Rating is clearly a manually maintained snapshot; no claim of live updates.
- Call, WhatsApp, email and Google profile links work. The WhatsApp controls carry the real WhatsApp glyph.
- No invented review quotes, service claims, hours, prices, statistics, experience figures or service areas.
- No AI-generated image is presented as Omni's team or a completed job.
- Mobile, tablet and desktop layouts have no horizontal overflow.
- `npm run typecheck` and `npm run build` pass.
- GitHub Pages deployment is verified after the redesign.

## 9. Pending client inputs
- Original logo PNGs are committed to `public/assets/branding/` and integrated (30 Nov 2026).
- Approval of the AI-generated imagery (service pictures and the hero model), or approved real photos to replace it; permission and captions for real project photos if a "Recent work" gallery is wanted.
- Confirmation that the three trust statements are the client's own and true for Omni (they are word for word the reference site's hero labels).
- Approval of the seven new service descriptions (carpet and the six property types), and exact inclusions and exclusions for each of the 11 services.
- Wording of the header phone button ("Call to book"): there is no online booking.
- A new social cover banner, with suitable approved images: the current one lists only Sofa, Kitchen, Bathroom and Windows and stays until then. We do not create a replacement.
- Real statistics (years trading, jobs, clients) only with evidence; the About story and team photos; confirmed service areas and business hours.
- Genuine testimonials / review permission if testimonials are desired.
- Pricing or quote process, if it should be shown. The quote FAQ is removed from the site until the client confirms it.
- Preferred enquiry channel, or approval of a form service if a real form submission is wanted; social media links.
- Confirmed domain name after purchase.
