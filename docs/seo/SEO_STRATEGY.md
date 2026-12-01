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
Focus on cleaning services, not general home maintenance. The four service categories visible in the client's supplied screenshots are sofa & upholstery, kitchen, bathroom and window cleaning. Exact scope and service-area details still need client confirmation.

## Google rating
Display 5.0 / 27 as a manual snapshot linked to the Google Business Profile (the hero chip and the trust-band card, both from `src/data/googleRating.ts`). Do not integrate Google Places API, incur API billing, or claim live synchronization in v1.

Keep the rating out of the structured data: do not add `aggregateRating` or `review`. The numbers are a hand-maintained screenshot, structured data may hold confirmed facts only, and Google does not show self-reported ratings for a business's own site. The rating belongs in the visible page, where it is clearly dated.

## Before launch
- Approved/licensed cleaning photography (the logo and brand kit are committed and integrated).
- Confirm exact services, service areas, hours and public address.
- Confirm final custom domain; update canonical URL and sitemap.
- Verify Google Business Profile and Search Console.
- Use genuine customer reviews only; never fabricate or purchase testimonials.
- Extend structured data only with verified facts.
