# Kiro Implementation Update — Close Omni Home Service Audit Gaps

Read first: AGENTS.md, docs/product/PRD.md, docs/design/DESIGN_BRIEF.md, docs/design/DESIGN_SYSTEM.md, docs/ASSET-MANIFEST.md, docs/delivery/REPO_AUDIT_2026-11-30.md and docs/delivery/IMPLEMENTATION_PLAN.md.

Work in the existing repository. Do not rebuild from scratch. Preserve React + TypeScript + Vite + Tailwind CSS v4, relative Vite base, GitHub Pages deployment, build-time prerender and existing SEO/contact helpers.

## Required implementation
1. Add a visible trust/value section using exactly these client-supplied statements: Skilled & Experienced Cleaning Experts; Exceptional Quality & Precision; Customer-Focused Service. Do not turn these into invented proof claims.
2. Render the manual Google rating prominently near the hero/trust section using src/data/googleRating.ts as the only source: 5.0 rating, 27 reviews, linked to https://maps.app.goo.gl/5rsidWr5NEthbYHBA. Label it Google rating. Never say live, real-time or automatically updated. No Google API or billing.
3. Add an accessible floating WhatsApp action using the existing whatsappHref() helper. Respect mobile safe areas and do not obscure content.
4. Add a WhatsApp action to the desktop header and an accessible equivalent in mobile navigation. Preserve the Call action.
5. Add a compact mobile Call + WhatsApp dock only if it does not overlap the browser safe area, page content or other controls.
6. Align section IDs and navigation. The current approach section uses id=approach while docs mention #why-omni. Choose one canonical ID and update code/docs consistently. Add a Contact nav anchor if usable on mobile.
7. Verify index.html favicon and manifest paths remain relative (./favicon.ico, ./site.webmanifest) for GitHub Pages project hosting. Check the generated dist/index.html after prerender.
8. Reconsider the business-card print image in the approach section. Prefer a process/benefit visual using confirmed facts, or omit the image if no suitable approved photo exists.
9. Keep the four service cards and local illustrations. Keep the disclosure that these are illustrations, not real completed-job photos.
10. Reconcile IMPLEMENTATION_PLAN.md, README.md and relevant docs so checkboxes and status descriptions match the real implementation.

## Content guardrails
Do not invent prices, testimonials, review quotes, guarantees, years of experience, certifications, staff counts, response times, operating hours, exact service areas, public address or service inclusions. Exact service scope is still pending client confirmation. No backend, database, booking, payment, paid APIs, Google Places API or live rating sync.

## QA — mandatory
- Run npm ci, npm run typecheck and npm run build.
- Inspect dist/index.html, dist/sitemap.xml and dist/robots.txt after prerender.
- Verify every local asset reference resolves on the GitHub Pages project path /omni-home-service/.
- Test 320, 375, 640, 768, 900, 1024 and 1440 px widths.
- Test keyboard navigation, menu, FAQ, focus states, contrast, reduced motion, call, WhatsApp, email and Google links.
- Check browser console, image loading and layout shift.
- Report exactly which tests were run and their actual results. Do not claim visual QA unless the rendered site was actually inspected on mobile and desktop.
- Do not claim deployment success until the latest GitHub Actions run is checked.

Implement the changes, commit them, and return changed files, test results, deployment status and remaining client inputs.