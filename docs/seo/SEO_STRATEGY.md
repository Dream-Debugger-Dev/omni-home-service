# SEO Strategy — Omni Home Service

## Goal
Help people in Hyderabad discover Omni Home Service for cleaning services and turn website visits into calls and WhatsApp enquiries.

## Confirmed facts
- Business: Omni Home Service
- Category shown in supplied Google screenshot: House cleaning service
- Location context: Hyderabad, Telangana, India
- Google profile: https://maps.app.goo.gl/5rsidWr5NEthbYHBA
- Supplied screenshot snapshot: 5.0 / 27 reviews (30 Nov 2026); manually maintained only

## Existing technical SEO
The current project has build-time pre-rendering and SEO generation. Preserve `scripts/prerender.mjs`, `src/lib/seo.ts`, `src/config/site.ts`, sitemap and robots generation. Use confirmed facts only.

## Icons and link previews
- Favicons come from the supplied `omni-favicon-png-pack.zip` (16, 32, 48, 96, 180 and 192 px PNG, plus a `favicon.ico`), linked in `index.html`. The 48 and 96 px sizes are the multiples of 48 that Google asks for in search results.
- `og:image` and `twitter:image` use `assets/branding/web/omni-social-preview-1200x630.png`, built from the supplied cover banner. The URL is made absolute from `src/config/site.ts`, so it follows the custom domain automatically.
- Structured data `logo` points to a square 512 px logo on white (`assets/branding/web/omni-logo-512.png`).

## Content direction
Focus on cleaning services, not general home maintenance. The client approved 11 service categories on 2 Dec 2026: carpet, kitchen, bathroom, window, sofa & upholstery, and deep cleaning for houses, offices, apartments, villas, new buildings and shopping malls. They are defined once in `src/data/services.ts`. Exact scope and service-area details still need client confirmation.

## Metadata and structured data for the services
All of this is built at prerender time from `src/data/services.ts`, so it cannot drift from the page:
- Title: `Home & Office Deep Cleaning in Hyderabad | Omni Home Service` (60 characters). The phrase comes from `serviceHeadline`.
- Meta description: `Professional deep cleaning in Hyderabad for houses, offices, apartments, villas, new buildings and shopping malls. Call or WhatsApp +91 78423 06364.` (148 characters, under the 160 that search results usually show). The carpet, kitchen, bathroom, window and sofa services are not named here to stay within that length; they are in the page text and in the structured data.
- Social description: `Home & Office Deep Cleaning in Hyderabad. Call or WhatsApp +91 78423 06364.`
- JSON-LD: one schema.org `Service` node per approved service, with `name`, `serviceType`, `provider` (the `LocalBusiness`) and `areaServed` (Hyderabad). Names only: no descriptions, prices, ratings, reviews or offers.
- No `Service` node has an `image` property, so the 7 missing illustrations do not affect the structured data. Add `image` only once real, approved artwork exists for every service you add it to.
- The link-preview image (`og:image`) is still the supplied cover banner, which lists only Sofa, Kitchen, Bathroom and Windows. It needs replacing with a cover that fits all 11 services (see `docs/ASSET-MANIFEST.md`).

## Google rating
Display 5.0 / 27 as a manual snapshot linked to the Google Business Profile (the hero chip and the trust-band card, both from `src/data/googleRating.ts`). Do not integrate Google Places API, incur API billing, or claim live synchronization in v1.

Keep the rating out of the structured data: do not add `aggregateRating` or `review`. The numbers are a hand-maintained screenshot, structured data may hold confirmed facts only, and Google does not show self-reported ratings for a business's own site. The rating belongs in the visible page, where it is clearly dated.

## Before launch
- Approved/licensed cleaning photography (the logo and brand kit are committed and integrated).
- Confirm exact inclusions for the 11 services, service areas, hours and public address.
- Replace the link-preview cover with one that covers all 11 services, and supply the 7 missing service illustrations.
- Confirm final custom domain; update canonical URL and sitemap.
- Verify Google Business Profile and Search Console.
- Use genuine customer reviews only; never fabricate or purchase testimonials.
- Extend structured data only with verified facts.
