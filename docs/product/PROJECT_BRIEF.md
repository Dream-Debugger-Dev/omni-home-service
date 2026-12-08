# Project Brief — Omni Home Service

## Objective
Create an original, responsive cleaning-services website for Omni Home Service, Hyderabad. The client selected https://urbanprodeepcleaning.com/ as a reference and supplied the original Omni logo plus screenshots of cleaning-service cards. Follow the reference's broad purpose and content hierarchy, not its assets, exact design or copy.

## Confirmed facts
- Business name: Omni Home Service
- Email: omnihomeservice1@gmail.com
- Phone: 07842306364
- WhatsApp: same number, confirmed
- Location context: Hyderabad, Telangana, India
- Google Business Profile: https://maps.app.goo.gl/5rsidWr5NEthbYHBA
- Google search screenshot (30 Nov 2026): 5.0 rating, 27 reviews, category House cleaning service
- Hosting: GitHub Pages, public repository
- Custom domain: pending purchase

## Current client-led direction
- Cleaning services only; do not position Omni as a general home-maintenance provider. Since 2 Dec 2026 office, apartment, villa, new-building and shopping-mall deep cleaning are approved services, so workplace cleaning is no longer excluded.
- Use the original Omni logo and a red / deep red / charcoal / white palette derived from it.
- Eleven client-approved categories (final list, 2 Dec 2026): Carpet, Kitchen, Bathroom, Window, Sofa & Upholstery, House Deep, Office Deep, Apartment Deep, Villa Deep, New Building Deep and Shopping Mall Deep Cleaning. They live in `src/data/services.ts`. Since 7 Dec 2026 all eleven cards show pictures from the owner's AI-generated visual pack (illustrative, labelled as such); the client's own four illustrations are kept and can be restored.
- Homepage structure (7 Dec 2026): follow the section order and element placement of the reference site (twelve sections: header, hero, benefits, services, about, moving ticker, call-to-action banner, gallery, statistics, testimonials, contact, footer) with Omni's own branding, wording, imagery and only client-confirmed facts. See `docs/design/REFERENCE_LAYOUT_ANALYSIS.md`.
- Show Google 5.0 / 27 as a manually maintained snapshot linked to the Google listing. It is not live and must not be described as automatically updating.
- Primary contact actions: Call, WhatsApp and email.

## Pending
- Original logo PNGs are committed to `public/assets/branding/` and integrated (30 Nov 2026).
- Exact inclusions and exclusions for each of the 11 services
- Client approval of the AI-generated imagery, or real photos to replace it; a new social cover banner that covers all services
- Confirmation of the three trust statements and of the header button wording ("Call to book")
- Real statistics (with evidence), the About story and team photos
- Approved photos and usage permission
- Service area and operating hours
- Genuine testimonials / review permissions
- Quote / pricing policy
- Final custom domain

## Out of scope for v1
Backend, database, paid APIs, Google Places API, live rating sync, Cloudflare Worker, booking system, payment, CMS or customer portal.
