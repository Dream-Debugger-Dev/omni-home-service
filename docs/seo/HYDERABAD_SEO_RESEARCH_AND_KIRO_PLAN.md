# Omni Home Service — Hyderabad SEO Research & Kiro Implementation Blueprint

**Prepared:** 7 December 2026  
**Repository:** `Dream-Debugger-Dev/omni-home-service`  
**Implementation target:** Existing React + TypeScript + Vite single-page website  
**Status:** Research-informed plan; client confirmations and Search Console/GBP access still required  
**Scope guard:** This document does not authorize extra landing pages, backend work, paid tools, paid ads, or a redesign.

---

## 1. Business objective and scope

Primary objective: increase qualified organic discovery for Omni Home Service's confirmed cleaning services in Hyderabad and convert relevant visitors into phone calls and WhatsApp enquiries.

The client purchased a **single-page website**. Keep one canonical homepage. Do not create 11 service URLs, blog/CMS, booking engine, backend, database, paid integrations, or a new site architecture as part of this work.

The site currently has build-time prerendering and an SEO pipeline. Preserve and extend it rather than replacing it.

### Success means

1. Google can crawl and index the canonical production URL.
2. The rendered HTML contains meaningful, accurate service and business information.
3. Relevant Hyderabad search impressions and clicks grow over time.
4. Mobile visitors can quickly understand services and contact the business.
5. Calls and WhatsApp enquiries can be measured without collecting unnecessary personal data.
6. No unverified claims, fake reviews, keyword stuffing, doorway pages, or misleading location signals are introduced.

**No one can guarantee a Google position, traffic volume, or number of leads.** Report measured outcomes, not promises.

---

## 2. Existing verified project facts

Use repository source files as the source of truth and re-check them before implementation.

- Business name: Omni Home Service.
- Business category shown in supplied Google Business Profile screenshot: House cleaning service.
- Business location context: Hyderabad, Telangana, India.
- Phone: +91 78423 06364 (source value is stored in `src/config/business.ts`).
- Email: omnihomeservice1@gmail.com.
- WhatsApp: enabled on the confirmed phone number.
- Google Business Profile link: https://maps.app.goo.gl/5rsidWr5NEthbYHBA
- Custom domain: not yet confirmed in `src/config/business.ts`; `business.website` is empty.
- Approved service categories in `src/data/services.ts`:
  1. Carpet Cleaning
  2. Kitchen Cleaning
  3. Bathroom Cleaning
  4. Window Cleaning
  5. Sofa & Upholstery Cleaning
  6. House Deep Cleaning
  7. Office Deep Cleaning
  8. Apartment Deep Cleaning
  9. Villa Deep Cleaning
  10. New Building Deep Cleaning
  11. Shopping Mall Deep Cleaning
- Current SEO title: `Deep Cleaning Services in Hyderabad | Omni Home Service`.
- Current project already generates canonical metadata, Open Graph/Twitter metadata, JSON-LD, sitemap.xml, robots.txt and prerendered HTML.
- Four service illustrations are available. Seven remain pending client-supplied artwork.
- Seven service descriptions are marked pending client approval. Four descriptions are based on client reference screenshots.
- Existing manual Google rating snapshot was 5.0 / 27 on 30 Nov 2026. It is not a live API feed. Keep the rating out of structured data; never imply it is current unless re-verified and dated.
- Existing docs say exact service inclusions, operating hours, public address and service-area localities are not fully confirmed.

Do not silently change these facts. If a discrepancy is discovered, record it and ask for client confirmation.

---

## 3. Hyderabad market and competitor research

### 3.1 Market observations from public search

The public search sample for Hyderabad shows several types of competitors:

- Large multi-category marketplaces, notably Urban Company, presenting full-home, room-wise, kitchen, bathroom and sofa cleaning with clear package details and booking flows.
- Local independent providers around Gachibowli, Nanakramguda, Financial District, Gowlidoddy and Nallagandla, with categories such as full-home deep cleaning, kitchen/bathroom cleaning, upholstery, carpet and office cleaning.
- Specialist businesses focused on one category, such as sofa/upholstery or facility management.

Examples surfaced during research (not endorsements and not a complete market census):
- Urban Company Hyderabad: https://www.urbancompany.com/hyderabad-professional-home-cleaning
- AS Professional Full Home Deep Cleaning Service, Gachibowli.
- TK STAR Deep Cleaning Service LLP, Financial District/Nanakramguda.
- Naren Cleaning Services, Gowlidoddy/Gachibowli.
- Easy Cleaning Home Services, Financial District/Gachibowli.
- Local upholstery/sofa specialists around Gopanpalle/Nallagandla.

Public local listings and competitor pages change. Re-check current competitor websites, GBP categories, service descriptions, offers, reviews and coverage before using any competitor-specific claim. Never copy their wording, photos, prices, guarantees or reviews.

### 3.1.1 Current operating geography — owner clarification (7 Dec 2026)

The owner clarified that Omni is currently a small, growing business whose practical core market is **Gachibowli, Financial District and nearby localities**. The business may consider enquiries from across Hyderabad, but citywide fulfilment capacity is not yet confirmed.

Apply this two-tier approach:
- **Primary service focus:** Gachibowli, Financial District, Nanakramguda and other nearby neighbourhoods only after the owner confirms each locality is operationally serviceable.
- **Secondary enquiry reach:** Hyderabad-wide enquiries may be accepted for availability/quotation review. Do not imply guaranteed citywide coverage or promise fulfilment before confirming team capacity, travel cost and scheduling.
- Website wording should communicate the core operating area clearly and invite customers elsewhere in Hyderabad to enquire about availability.
- Do not list all Hyderabad localities as confirmed service areas in LocalBusiness schema or Google Business Profile merely to capture search traffic.
- Review actual booking origin, acceptance rate, travel time and profitable fulfilment monthly. Expand the primary service-area list only when operational data supports it.

Public competitor listings around Gachibowli/Financial District show a dense local category with providers such as ICON HOME CLEANING SERVICES, Spotles Solutions, AS Professional Full Home Deep Cleaning Service, Sanitize Solutions, TK STAR Deep Cleaning Service LLP, Easy Cleaning Home Services and others. This is a qualitative snapshot, not a verified ranking or complete competitor census. Do not copy their claims or reviews.

### 3.2 Competitive implications

Omni should not try to imitate a large marketplace's app, package catalogue or booking system. For a small local service business, the website should compete through:

1. **Local relevance:** name only localities that the owner confirms are actually served.
2. **Service clarity:** make all 11 approved service categories easy to find and understand.
3. **Trust evidence:** real project photos, genuine customer feedback with permission, accurate business information and a clear enquiry process.
4. **Commercial clarity:** explain how to request a quote; do not invent fixed prices or inclusions.
5. **Low-friction conversion:** prominent call and WhatsApp actions, mobile-first layout and pre-filled enquiry text.
6. **Residential and commercial distinction:** make office, apartment, villa, new-building and shopping-mall enquiries understandable to their respective audiences.

### 3.3 Research limitations

This public search sample is qualitative. It does **not** establish:
- monthly keyword search volume;
- exact keyword difficulty or CPC;
- Omni's current Google ranking;
- competitor conversion rates;
- which locality has the highest demand;
- whether Omni can serve a particular neighbourhood.

Do not invent these numbers. Use Google Keyword Planner (if the owner has access), Google Trends, Search Console query data and actual lead records to validate demand. Label estimates and source dates.

---

## 4. Keyword and search-intent strategy

Treat the following as **candidate keyword themes**, not verified volume rankings. Validate actual wording and demand using Keyword Planner, Trends and Search Console before assigning numeric volume or difficulty.

### Tier A — Core commercial intent
- deep cleaning services in Hyderabad
- home deep cleaning Hyderabad
- house cleaning services Hyderabad
- professional cleaning services Hyderabad
- home cleaning services near me (location-dependent; do not force this phrase into copy)

### Tier B — Service-specific intent
- kitchen cleaning services Hyderabad
- bathroom deep cleaning Hyderabad
- sofa cleaning Hyderabad
- sofa and upholstery cleaning Hyderabad
- carpet cleaning Hyderabad
- window cleaning services Hyderabad

### Tier C — Property and commercial intent
- office deep cleaning Hyderabad
- office cleaning services Hyderabad
- apartment deep cleaning Hyderabad
- villa deep cleaning Hyderabad
- new building cleaning Hyderabad
- post-construction cleaning Hyderabad (**use only if client confirms this is genuinely offered**)
- shopping mall cleaning services Hyderabad

### Tier D — Locality modifiers (client confirmation required)
Potential local modifiers to validate include Gachibowli, Financial District, Nanakramguda, Gowlidoddy, Nallagandla, Manikonda, Kokapet, Narsingi, Kondapur and Madhapur. Do not publish these as service locations until the owner confirms operational coverage.

### Intent map for the one-page site

| Intent | Candidate target | Best on-page destination |
|---|---|---|
| Broad hire intent | Deep cleaning services in Hyderabad | Hero + main service overview |
| Home hire intent | Home/house deep cleaning Hyderabad | House/apartment/villa service cards |
| Room/surface hire intent | Kitchen, bathroom, window, carpet, sofa cleaning Hyderabad | Individual service sections/cards |
| Commercial hire intent | Office cleaning Hyderabad | Office deep-cleaning section |
| Property hire intent | New building / mall cleaning Hyderabad | Relevant property service sections |
| Brand/navigation intent | Omni Home Service phone, address, reviews | Contact + trust section |

A single URL has a real limitation: it cannot target 11 service intents as independently as 11 genuinely useful service pages. Because the paid scope is one page, make the homepage the best useful consolidated result rather than creating thin doorway pages or duplicate URLs.

---

## 5. Single-page content architecture

Keep the current design system and existing sections unless an audit demonstrates a clear usability or SEO issue. Improve information structure without a visual redesign.

Recommended semantic order (adapt to the actual current component structure):

1. Header/navigation with descriptive anchor links.
2. Hero: one clear H1 that describes the primary service and Hyderabad naturally; primary Call and WhatsApp CTAs.
3. Short introductory paragraph explaining who Omni serves, the main service types and confirmed operating geography.
4. Service overview with 11 cards. Each card has a real HTML heading, concise unique description and a relevant anchor/action.
5. Residential cleaning section: house, apartment and villa deep cleaning.
6. Commercial/property cleaning section: office, new building and shopping mall cleaning.
7. Specialist cleaning section: carpet, kitchen, bathroom, window, sofa/upholstery.
8. Why choose Omni: only verifiable differentiators; avoid generic unsupported superlatives.
9. How enquiry/service works: actual confirmed steps only.
10. Genuine work gallery when the client supplies approved photos.
11. Genuine testimonials/reviews with customer permission; never fabricated.
12. FAQ with useful answers based on confirmed business policy.
13. Service-area section using only confirmed localities.
14. Contact section with phone, WhatsApp, email and Google Business Profile link.
15. Footer with consistent business identity and contact details.

Do not add all localities as keyword lists in the footer. Do not create hidden text or repetitive city-name blocks.

### Heading rules
- Exactly one meaningful H1 in the rendered page.
- H2 for major sections.
- H3 for service cards or subsections, depending on existing semantic structure.
- Headings describe the section; do not repeat the same exact-match phrase unnaturally.
- Keep service names visible as HTML text, not baked into images.

### Copy rules
- Write natural, useful English. Use customer vocabulary, not keyword-density targets.
- Explain the service and who it is for, only to the level confirmed by the client.
- Never claim trained/verified staff, eco-friendly chemicals, insurance, sanitization, guaranteed results, same-day availability, free inspection, fixed prices or specific equipment unless the client confirms it.
- Do not copy competitor descriptions.
- Keep existing client-approved text unchanged unless owner authorizes an edit.
- Mark all pending content in internal documentation, not in customer-facing copy.

---

## 6. On-page SEO implementation

Audit and improve these items:

- Unique, accurate title tag; retain the existing title unless search-intent and page-content review supports a better one.
- Meta description that accurately summarizes the service and Hyderabad coverage; do not promise Google will use it verbatim.
- Canonical URL must resolve to the final custom domain after it is confirmed. Never canonicalize the production site to a GitHub Pages preview after custom-domain launch.
- H1 and heading hierarchy.
- Descriptive anchor text and crawlable internal section links.
- Natural service/location terminology in visible copy.
- Useful image alt text describing the actual image; decorative images use empty alt where appropriate.
- Descriptive image filenames only when changing assets is practical; do not rename assets gratuitously.
- Open Graph and Twitter metadata with absolute production URLs.
- Consistent NAP (name, address if public, phone) across the website and Business Profile.
- Ensure phone, email, WhatsApp and Google profile links are correct and work on mobile.

Avoid:
- keyword stuffing;
- repeated city/locality lists;
- hidden text;
- fake service locations;
- doorway pages;
- duplicated metadata;
- fake or incentivized reviews;
- self-serving review schema or aggregateRating on the business's own site;
- promises of FAQ rich results or guaranteed rankings.

---

## 7. Local SEO and Google Business Profile

Website SEO alone cannot control Maps/local pack visibility. The owner should manage the real Business Profile in parallel.

### Owner/client actions
1. Confirm the owner has access and the profile is verified.
2. Confirm the exact real-world business name and primary category. Do not add keywords to the business name.
3. Confirm whether the business is a service-area business, a customer-facing storefront, or a hybrid.
4. If customers are served at their locations and there is no staffed customer-facing storefront, configure as a service-area business and hide the residential/private address as required by Google policy.
5. Set only genuine service areas. Do not select every Hyderabad locality to chase impressions.
6. Confirm regular and holiday operating hours.
7. Add accurate services, business description, phone and website.
8. Upload original, recent job photos and short videos with client permission.
9. Ask real customers for honest reviews without incentives; respond professionally to reviews.
10. Keep profile name, phone, website and service information consistent with the website.

Google says local results are mainly based on relevance, distance and prominence. Complete accurate profile data and genuine reviews/photos help customers understand the business; there is no paid shortcut to organic local ranking.

**Never change GBP address, categories, service areas or business name without the owner's explicit confirmation.** Do not create duplicate profiles.

---

## 8. Technical SEO and build pipeline

Preserve:
- `scripts/prerender.mjs`
- `src/lib/seo.ts`
- `src/config/site.ts`
- `src/config/business.ts`
- existing service data source
- existing sitemap and robots generation
- current GitHub Actions deployment workflow

Audit the actual production build, not only React source.

### Required checks
- Prerendered HTML includes meaningful visible content and metadata without relying on client-side JavaScript execution.
- HTTP response for canonical page is successful.
- Canonical is absolute, correct, and self-referencing on production.
- Sitemap contains only canonical, indexable production URLs. For this one-page site, do not add fabricated service URLs.
- robots.txt does not block important assets or the homepage.
- No accidental noindex on production.
- No duplicate or conflicting title, description, canonical or JSON-LD.
- JSON-LD parses as valid JSON.
- All internal section links resolve to existing IDs.
- All images load; width/height are declared where appropriate; modern formats/lazy loading used where compatible.
- Mobile layout has no horizontal overflow or obstructed CTAs.
- Performance and Core Web Vitals are measured on production using PageSpeed Insights / Lighthouse; do not claim a score without a test run.
- Accessibility: semantic landmarks, keyboard focus, form/link names, contrast and reduced-motion behavior.
- Check for 404s, redirect chains, mixed content and console errors.

### Structured data
- Keep one consistent LocalBusiness graph using the most specific appropriate subtype only when supported by Google's documentation and actual business model.
- Use only verified properties: business name, URL, phone, logo, address (only if public and valid), opening hours (after confirmation), and service area only where correctly supported.
- Keep provider and service entities linked consistently.
- Do not add invented street address, hours, price, geo coordinates, service coverage, rating or review.
- Do not use `aggregateRating` / `review` for the business's own self-serving reviews.
- Keep FAQ content visible and accurate. Do not promise FAQ rich results; Google restricts FAQ rich results largely to authoritative government and health sites.
- Validate JSON-LD with Schema.org Validator and Google Rich Results Test. Passing validation does not guarantee a rich result.

---

## 9. Lead conversion and measurement

### Conversion UX
- Keep Call and WhatsApp CTAs visible in the hero and contact section.
- Preserve the mobile quick-contact dock if usability testing confirms it does not cover content.
- Use service-specific prefilled WhatsApp text, e.g. “Hi Omni Home Service, I am enquiring about [service] in [locality]. Please share the next steps.”
- Do not auto-submit messages or collect data without user action.
- Make phone number tappable with `tel:`; WhatsApp destination must use the confirmed number.
- Ensure CTA labels are descriptive and accessible.
- Add a short enquiry prompt asking only for information needed to respond (service, locality, property type/size if relevant). Avoid unnecessary personal data.

### Analytics
Use Google Search Console as the primary organic search measurement source. If the owner approves and provides access:
- verify the final custom domain property;
- submit the canonical sitemap;
- inspect the homepage URL;
- monitor indexing, queries, impressions, clicks, CTR and average position;
- segment queries by service and locality where Search Console data permits.

For website interactions, only add GA4 or another analytics tool if the owner explicitly approves the privacy/cookie implications and account access. Track:
- `click_to_call`
- `click_whatsapp`
- `click_email`
- `click_google_business_profile`
- service-section CTA clicks

Do not claim that a click equals a completed lead. If possible, compare website events with actual qualified enquiries reported by the client.

### Reporting cadence
- Baseline before changes: index status, query impressions/clicks, page CTR, top queries, mobile performance and CTA clicks if analytics exists.
- After deployment: validate crawlability immediately; inspect Search Console over subsequent weeks.
- Monthly: compare same date ranges; identify queries with impressions but weak CTR, and queries with clicks but poor lead quality.
- Do not make major edits based on a few days of noisy data.

---

## 10. Client input register — blockers to accurate content

Do not invent answers. Create/update a checklist for the owner to confirm:

| Input | Why it matters | Status |
|---|---|---|
| Final custom domain | Canonical, sitemap, OG URLs, Search Console | Pending |
| Exact localities actually served | Local copy and GBP service area | Pending |
| Service-area vs storefront model | GBP address visibility and schema | Pending |
| Public business address (if any) | NAP and LocalBusiness schema | Pending |
| Operating hours and holiday hours | Contact expectations and schema | Pending |
| Exact inclusions/exclusions for all 11 services | Unique helpful service copy | Pending |
| Whether post-construction cleanup is offered | Avoid misrepresenting new-building service | Pending |
| Quote/pricing policy | FAQ and conversion copy | Pending |
| Real job photos and usage permission | Trust and image content | Pending |
| Genuine testimonial permissions | Review/testimonial section | Pending |
| Team/equipment/process claims | Trust differentiators | Pending |
| GBP owner/manager access | Profile audit and optimization | Pending |
| Search Console property access | Baseline and ongoing measurement | Pending |
| Analytics approval/account access | CTA measurement | Pending |

---

## 11. Kiro implementation sequence

Kiro must work in small auditable phases. Do not ask it to rewrite the entire website in one autonomous pass.

### Phase 0 — Read-only audit
- Read this blueprint and existing SEO, delivery and client-content docs.
- Inspect all current page components, rendered HTML, SEO utilities, build scripts, workflow and asset references.
- Run typecheck/build and record results.
- Report current H1/H2/H3 structure, metadata, canonical, JSON-LD, sitemap, robots, image alt, CTA links and performance risks.
- Compare current output against this plan.
- Do not edit files.

### Phase 1 — Research validation
- Re-check current Hyderabad competitor search results and official Google documentation.
- Use Keyword Planner/Trends/Search Console only if credentials/access are supplied.
- Produce a keyword map with intent, page section, validation source and confidence.
- Never fabricate search volume, difficulty, ranking or competitor traffic.
- Mark any locality or service claim needing client approval.
- Do not edit production code.

### Phase 2 — Content and on-page changes
- Propose a concise copy/heading/metadata diff.
- Keep one URL and current visual identity.
- Keep all 11 client-approved services.
- Do not alter client-approved wording without approval.
- Do not publish pending claims.
- Wait for owner approval before changing customer-facing copy.

### Phase 3 — Technical implementation
- Implement only approved changes in existing architecture.
- Avoid new dependencies unless necessary and approved.
- Preserve prerendering and build-time SEO generation.
- Update canonical only when final domain is known and connected.
- Do not add fake address, hours, geo, review, rating or service areas.
- Keep JSON-LD synchronized with visible content.

### Phase 4 — Conversion improvements
- Implement service-specific WhatsApp prefill only after validating the existing contact flow.
- Preserve accessible mobile CTAs.
- Add analytics only after explicit owner approval.
- No backend, booking system or CRM in this scope.

### Phase 5 — QA and release readiness
Run:
- `npm ci`
- `npm run typecheck`
- `npm run build`
- existing project tests and SEO validation scripts
- HTML inspection of `dist/index.html`
- JSON-LD validation
- link/asset checks
- responsive checks at 320, 375, 640, 768, 1024 and 1440 px
- keyboard and reduced-motion checks
- Lighthouse/PageSpeed test on deployed URL when available

Report exact command outputs, failures, warnings and screenshots. Do not say “SEO complete” if Search Console, GBP, domain or client-input blockers remain.

### Phase 6 — Deployment checklist
- Owner approves final diff.
- Final domain is connected and HTTPS works.
- Canonical and sitemap use the final domain.
- Search Console domain property is verified and sitemap submitted.
- GBP website URL is updated by the owner.
- Live page source, canonical, robots, sitemap, structured data and CTAs are rechecked.
- Monitor Search Console after Google recrawls.

---

## 12. Definition of done

### Website implementation done
- One-page scope preserved.
- All 11 approved service categories represented accurately.
- One meaningful H1 and logical heading hierarchy.
- Unique accurate metadata.
- Correct production canonical and sitemap.
- Prerendered content is crawlable.
- Valid consistent structured data using verified facts only.
- Correct mobile Call/WhatsApp links.
- No broken links/assets, build errors or serious accessibility issues.
- QA evidence recorded.

### Local SEO setup done
- Owner confirms GBP access and business model.
- Profile categories, details, hours and service areas are accurate.
- Real photos and honest review process are in place.
- Website and profile business details match.

### Performance measurement active
- Search Console verified.
- Baseline and post-launch query data captured.
- CTA tracking configured only with approval.
- Monthly report distinguishes impressions, clicks, calls, WhatsApp clicks and qualified enquiries.

---

## 13. Research references

Official Google documentation:
- Google Search Essentials: https://developers.google.com/search/docs/essentials
- SEO Starter Guide: https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- LocalBusiness structured data: https://developers.google.com/search/docs/appearance/structured-data/local-business
- Google Business Profile representation guidelines: https://support.google.com/business/answer/3038177
- Local ranking guidance: https://support.google.com/business/answer/7091
- Search Console guide: https://developers.google.com/search/docs/monitor-debug/search-console-start/
- Search Console performance report: https://support.google.com/webmasters/answer/17010961

Market/competitor examples:
- Urban Company Hyderabad home cleaning: https://www.urbancompany.com/hyderabad-professional-home-cleaning
- Urban Company Hyderabad: https://www.urbancompany.com/hyderabad

Research note: competitor listings and service details are snapshots and must be re-checked before relying on them. This document intentionally does not state unsupported keyword volumes or competitor rankings.

---

## 14. Kiro master prompt

Paste this into Kiro after opening the repository:

> Read `docs/seo/HYDERABAD_SEO_RESEARCH_AND_KIRO_PLAN.md` completely before doing anything. This repository is a paid client project with an explicitly agreed **single-page website** scope. Your task is to execute the plan conservatively, not redesign or expand the product.
>
> Start with Phase 0 only. Inspect the complete repository and production build. Do not edit any file during the audit. Return a detailed gap report with exact file paths, current behavior, test commands/results, risks, blockers and a proposed minimal diff.
>
> Hard constraints:
> - Never create service-specific pages, blog pages, backend, database, CMS, booking flow or paid integration.
> - Never invent service inclusions, prices, guarantees, certifications, hours, address, service areas, staff credentials, equipment, reviews or performance metrics.
> - Do not overwrite client-approved content.
> - Do not add keyword stuffing, hidden text, doorway pages, fake reviews or self-serving rating schema.
> - Preserve React + TypeScript + Vite, Tailwind, prerendering, current SEO pipeline and current visual design.
> - Use `src/config/business.ts` and `src/data/services.ts` as the factual sources of truth.
> - Do not update canonical/domain until the final custom domain is confirmed.
> - Do not add analytics until the owner approves.
> - Do not deploy or push to the production branch.
>
> After Phase 0, stop and present the audit. Wait for explicit approval before Phase 1/2 implementation. For every later phase, make the smallest useful change, run the relevant checks, inspect the generated HTML, and report exactly what changed and what remains blocked. If a task needs client information, stop and mark it pending rather than guessing.
