# SEO Strategy

## Goal
Appear when people in Hyderabad search for cleaning services, and turn those visits into calls and WhatsApp messages (client priority, 30 Nov 2026).

## Confirmed context
Omni Home Service is a home service / cleaning business in Hyderabad. Exact service categories and service areas remain unconfirmed.

## Built into the site (30 Nov 2026)
- **Pre-rendered HTML.** `npm run build` renders the page to static HTML (`scripts/prerender.mjs`), so crawlers and link previews (WhatsApp, Facebook) get the full text without running JavaScript. React then hydrates it in the browser.
- **Head tags.** Title "Home Cleaning Services in Hyderabad | Omni Home Service", meta description, canonical URL, `lang="en-IN"`, Open Graph and Twitter tags with a 1200×630 preview image (`public/social-preview.png`).
- **Structured data (JSON-LD).** `LocalBusiness` (name, phone in +91 form, email, Hyderabad / Telangana / IN, area served: Hyderabad), `WebSite`, and `FAQPage` generated from `src/data/faqs.ts`. Confirmed facts only: no ratings, reviews, prices, hours or street address.
- **sitemap.xml and robots.txt**, generated at build time.
- **Favicon, app icons and web manifest** (temporary mark from the placeholder wordmark).

All of it comes from `src/config/site.ts` and `src/config/business.ts`; `src/lib/seo.ts` builds the tags. When the domain is connected, set `business.website` and rebuild; every URL updates.

Crawlers read robots.txt only at a host root, so ours takes effect once the custom domain is live. Until then, submit `sitemap.xml` in Google Search Console.

## What will move rankings, in order of impact
1. **Google Business Profile.** The map results for "cleaning services in Hyderabad" and "near me" searches come from Google Business Profile, not from the website. The client creates and verifies it: category "House cleaning service", service area, phone, WhatsApp, hours, real photos, and a link to the site.
2. **Custom domain, bought early.** Links, reviews and search history build up on the final address. The github.io address works meanwhile, and GitHub redirects it to the custom domain once that is connected.
3. **One page per confirmed service**, each with its own title, heading, inclusions, FAQs and `Service` structured data. Target phrases to map onto the confirmed list: "home cleaning services in Hyderabad", "deep cleaning Hyderabad", "bathroom cleaning", "kitchen cleaning", "sofa cleaning", "carpet cleaning". Pages go up only for services the client confirms.
4. **Locality pages, only for confirmed areas**, each with real local detail. No copy-paste "doorway" pages.
5. **Genuine Google reviews.** Ask every customer, reply to every review. Never invent or buy them.
6. **Search Console and Bing Webmaster Tools.** Verify the site, submit the sitemap, watch which searches bring visitors.
7. **Consistent listings.** The same name, phone and website on Justdial, Sulekha, Facebook, Instagram and similar directories.
8. **Speed.** Self-host the fonts, and replace the hot-linked placeholder photos with optimized local images (modern formats, responsive sizes).
9. **Helpful content.** Answers to real customer questions (for example, how to prepare for a deep clean), with no invented business claims.

## Before launch
- Confirm exact business name, public address, service areas, phone, hours and services.
- Confirm final domain and set `business.website`.
- Write unique titles and meta descriptions for every new page (add them to `src/lib/seo.ts` and `sitePages`).
- Add descriptive alt text for every approved image.
- Extend structured data only with verified facts (hours, address, services, review source).
- Verify Google Search Console and submit the sitemap.

## Content integrity
Do not invent review counts, ratings, years in business, certifications, guarantees, prices or service locations.
