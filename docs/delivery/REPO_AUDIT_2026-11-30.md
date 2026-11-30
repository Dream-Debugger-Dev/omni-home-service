# Repository Audit — 30 November 2026

Repository: `Dream-Debugger-Dev/omni-home-service`
Branch: `main`
Audit basis: GitHub tree and source files inspected on 30 Nov 2026, compared with client requirements and prior project decisions.

## Executive result
The brand asset integration is substantially complete and the site has a coherent Omni red / charcoal / white cleaning-services direction. The homepage does not yet satisfy all documented acceptance criteria. Treat the site as implementation in progress, not client-launch ready.

## Verified complete
- React + TypeScript + Vite + Tailwind CSS v4 static architecture.
- GitHub Pages workflow uses Node 22, npm ci, npm run build and deploys dist/.
- Vite uses relative base './'.
- Build-time prerender and SEO generation are present.
- Business contact data is centralized in src/config/business.ts.
- Call, WhatsApp and email URL helpers exist in src/lib/contact.ts.
- Four required service categories and catalogue illustrations are in src/data/services.ts and public/assets/services/.
- Original logo kit, web-sized derivatives, social preview and favicon files are present.
- Header, footer, hero, service cards, About, approach, FAQ and contact sections exist.
- Manual Google rating snapshot is stored as 5.0 / 27 with isLive false; no live/paid Google API is configured.
- Latest inspected GitHub Pages workflow run #51 completed successfully for its commit. This is not a substitute for visual QA of the current deployment.

## Gaps to fix before client review
1. The rendered homepage has no visible trust/value section for the three client-supplied statements: Skilled & Experienced Cleaning Experts; Exceptional Quality & Precision; Customer-Focused Service.
2. The 5.0 / 27 Google rating exists in src/data/googleRating.ts but is not prominently rendered on the homepage. Source inspection found the Google profile link in the footer only. Add a visible badge near hero/trust; label Google rating, link to the supplied profile, and never call it live.
3. There is no floating WhatsApp action. Hero, contact and footer links exist; add an accessible floating action that respects mobile safe areas and does not cover content.
4. Header has a Call CTA but no WhatsApp CTA. Add WhatsApp on desktop and an accessible equivalent in mobile navigation.
5. A persistent mobile call affordance is not clearly implemented. Add a compact Call + WhatsApp dock only if it does not obscure content or safe areas.
6. Navigation spec and implementation drift: the approach section uses id=approach while docs mention #why-omni. Align the ID and docs. Consider a Contact navigation anchor.
7. index.html had root-relative favicon and manifest paths which break on the GitHub Pages project path. This audit commit changes them to document-relative ./ paths; verify the built dist output.
8. The approach section currently displays a business-card print image. Consider replacing it with a process/benefit visual or omitting it; do not treat a business card as service proof.

## Careful content review
- Service cards use illustrations and correctly disclose that they are not photos of completed jobs.
- Exact service inclusions, operating hours, service area, quote policy and public address remain unconfirmed. Keep cautious copy until client confirms.
- Do not add fake testimonials, invented statistics, guarantees, certifications, years of experience or prices.
- Obtain client-approved cleaning photos or properly licensed representative photos. Never imply they show Omni staff or completed work.

## Technical QA still required
- Run npm ci, npm run typecheck and npm run build from a clean checkout.
- Inspect dist/index.html after prerender and verify favicon, manifest, canonical, OG and Twitter metadata paths.
- Confirm all local asset URLs resolve under /omni-home-service/.
- Test 320, 375, 640, 768, 900, 1024 and 1440 CSS px.
- Test mobile menu, FAQ keyboard interaction, focus, contrast, reduced motion, call, WhatsApp, email and Google profile links.
- Check image loading, layout shifts and browser console errors.
- Verify the latest GitHub Actions run after the next code update and visually inspect the live site on phone and desktop.

## Client launch blockers
- Client approval of exact service inclusions and exclusions.
- Approved cleaning/team photos and usage rights, or approval for licensed representative images.
- Confirmed service areas and business hours if published.
- Genuine testimonials and permission if testimonials are shown.
- Confirmed pricing / quote policy if pricing is shown.
- Custom domain purchase and DNS setup if required.

## Scope guardrails
Keep v1 static: no backend, database, paid API, Google Places API, live rating sync, Cloudflare Worker, booking, payments, customer portal or CMS. Do not add unapproved cleaning categories or general home-maintenance / workplace services.