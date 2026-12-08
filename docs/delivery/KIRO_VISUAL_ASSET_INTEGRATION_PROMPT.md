> **Record, 7 Dec 2026.** The owner's implementation brief for the visual pack, kept as received below the line. It was carried out in batches A and B of the reference-layout rework and then extended by his later requirement to follow the reference site's section order (`docs/design/REFERENCE_LAYOUT_ANALYSIS.md`). The brief's "do not push or deploy without my explicit approval" is why the work stayed in local commits until he approved the push. Results and checks: `docs/delivery/LAYOUT_REWORK_AUDIT_2026-12-07.md` and `docs/delivery/IMPLEMENTATION_PLAN.md`.

---

# Kiro implementation brief — Omni Home Service visual asset integration

Repository: `Dream-Debugger-Dev/omni-home-service`, branch `main`.

First sync safely with the latest `origin/main`. Inspect `AGENTS.md`, the current asset manifest, design system, service data, HomePage, HeroSection, and ServicesSection before editing. Preserve uncommitted work; do not reset or overwrite it.

## Asset handoff

I will copy the supplied asset pack's `public/` folder into the repository root. Merge it with the existing `public/` folder; never replace existing brand assets.

Service images:
- `/images/services/carpet-cleaning.png`
- `/images/services/kitchen-cleaning.png`
- `/images/services/bathroom-cleaning.png`
- `/images/services/window-cleaning.png`
- `/images/services/sofa-upholstery-cleaning.png`
- `/images/services/house-deep-cleaning.png`
- `/images/services/office-deep-cleaning.png`
- `/images/services/apartment-deep-cleaning.png`
- `/images/services/villa-deep-cleaning.png`
- `/images/services/new-building-deep-cleaning.png`
- `/images/services/shopping-mall-deep-cleaning.png`

Hero model:
- `/images/hero/omni-hero-model.png`

## Required implementation

1. Update the existing centralized service data so all 11 client-approved categories map to the matching image path. Preserve existing service slugs/IDs and do not duplicate categories.
2. Render the 11 individual service images in the existing Services/catalog section, using the current architecture and responsive design system. Keep all images distinct and mapped correctly.
3. Update the Hero section to use the transparent hero model. Desktop: headline, supporting copy and Call/WhatsApp CTAs on the left; smiling model on the right. Mobile: stack copy first, model below, with no horizontal overflow and no clipped CTA.
4. Preserve the transparent image's aspect ratio and use `object-fit: contain`; do not crop the model. Provide a sensible max-width and responsive sizing.
5. Use the official original Omni logo already in the repository for header/footer/brand placements. Do not invent, recreate, or rely on AI-rendered logo text. Only overlay the approved logo onto the model's shirt if it can be done cleanly and realistically; otherwise leave the shirt without a logo. Do not distort the logo.
6. Treat all generated catalog images as illustrative promotional imagery, not proof of real completed jobs. Do not add unsupported claims, service inclusions, pricing, testimonials, guarantees, or operating details.
7. Add/refresh the asset manifest and implementation documentation with exact paths and usage notes. Mention that the 11 service images are 4:3 and the hero model is a transparent portrait PNG.
8. Do not use any collage/composite image as an individual category asset.

## Verification

Run `npm ci`, `npm run typecheck`, and `npm run build` if supported by the repo instructions. Inspect the generated `dist` output and verify every referenced image is present. Check the hero and service grid at mobile and desktop breakpoints, including 320, 375, 768, 1024, and 1440 px. Verify links and navigation remain intact.

Do not push or deploy without my explicit approval. Report changed files, test results, any image mapping issues, and remaining client approvals.
