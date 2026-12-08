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
- Title: `Deep Cleaning Services in Hyderabad | Omni Home Service` (55 characters). The phrase comes from `serviceHeadline`. It replaced "Home & Office Deep Cleaning" on 2 Dec 2026, because that wording left out the shopping mall and new-building services. It is also the Open Graph and Twitter title and the centre line of the footer.
- Meta description: `Professional deep cleaning in Hyderabad for houses, offices, apartments, villas, new buildings and shopping malls. Call or WhatsApp +91 78423 06364.` (148 characters, under the 160 that search results usually show). The carpet, kitchen, bathroom, window and sofa services are not named here to stay within that length; they are in the page text and in the structured data.
- Social description: `Deep Cleaning Services in Hyderabad. Call or WhatsApp +91 78423 06364.`
- The page's H1 is unchanged: it is the client's tagline "A clean home, a healthy home."
- `FAQPage` holds the two FAQ items on the page. The quote question was removed on 2 Dec 2026 until the client confirms its quote policy (`docs/product/CLIENT_CONTENT_CHECKLIST.md` keeps the original text).
- JSON-LD: one schema.org `Service` node per approved service, with `name`, `serviceType`, `provider` (the `LocalBusiness`) and `areaServed` (Hyderabad). Names only: no descriptions, prices, ratings, reviews or offers.
- No `Service` node has an `image` property. Add `image` only once real, approved artwork exists for every service you add it to (the AI-generated pack images are illustrations, not evidence of Omni's work).
- The link-preview image (`og:image`) is still the supplied cover banner, which lists only Sofa, Kitchen, Bathroom and Windows. It needs replacing with a cover that fits all 11 services (see `docs/ASSET-MANIFEST.md`).

## Page structure and SEO (7 Dec 2026 rework)
The homepage was reordered to follow the reference site's twelve sections (`docs/design/REFERENCE_LAYOUT_ANALYSIS.md`). It is still one page, with one `h1` (the client's tagline) and a clean heading order (`h2` per section, `h3` per card). Effects on SEO:
- The page title, meta description, Open Graph and Twitter tags, canonical URL, JSON-LD, sitemap and robots output are unchanged. The `FAQPage` still holds the two visible FAQ items, and the `Service` nodes still hold the 11 approved services, names only.
- The service names now appear in more visible places (cards, ticker, gallery, enquiry form options, footer links). All of them read from `src/data/services.ts`, so the wording stays identical to the structured data.
- Everything is in the prerendered HTML, including the repeated ticker names (the second copy is `aria-hidden`), the FAQ answers and the gallery tiles. The testimonials section is not in the HTML while the list is empty.
- No new landing pages and no locality lists. The owner's note (7 Dec 2026) says citywide fulfilment is not confirmed, so no copy promises coverage beyond "tell us where you are and we'll confirm availability".
- The statistics band repeats the dated Google snapshot; it stays out of the structured data like the other rating displays.

## Images and page speed
- Pages load WebP copies only. Service pictures have 480 w and 960 w versions and the hero model 540, 810 and 1086 w, chosen with `srcset` and `sizes`; the PNG originals (28 MB) are never loaded. Every image has `width` and `height`, and layout shift measured 0.0000 (CLS) at 375 and 1440 px.
- The hero model is the largest above-the-fold image: it loads eagerly with `fetchpriority="high"` (69 KB at 540 w). Everything below the fold loads lazily.
- The AI-generated pictures are described honestly in their alt text ("Illustration of a cleaner in a black uniform and red gloves ...") and labelled on the page. They are decorative in the About collage (empty alt) and the hero. No `image` property is added to the structured data.

## Google rating
Display 5.0 / 27 as a manual snapshot linked to the Google Business Profile (the hero tile and the statistics band, both from `src/data/googleRating.ts`, each labelled "Google rating" and dated "As of 30 Nov 2026"). Do not integrate Google Places API, incur API billing, or claim live synchronization in v1.

Keep the rating out of the structured data: do not add `aggregateRating` or `review`. The numbers are a hand-maintained screenshot, structured data may hold confirmed facts only, and Google does not show self-reported ratings for a business's own site. The rating belongs in the visible page, where it is clearly dated.

## Before launch
- Approved/licensed cleaning photography (the logo and brand kit are committed and integrated).
- Confirm exact inclusions for the 11 services, service areas, hours and public address.
- Replace the link-preview cover with one that covers all 11 services (the 7 missing service pictures are now covered by the visual pack, pending the client's approval of AI-generated imagery).
- Confirm final custom domain; update canonical URL and sitemap.
- Verify Google Business Profile and Search Console.
- Use genuine customer reviews only; never fabricate or purchase testimonials.
- Extend structured data only with verified facts.
