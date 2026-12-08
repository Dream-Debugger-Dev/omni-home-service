> **Record, 7 Dec 2026.** The owner supplied this asset handoff with the visual pack; the text below the line is kept as received. It was carried out in the reference-layout rework (batches A and B). Where the repository differs from it: the `/images/...` paths listed here start with a slash and would return 404 on the GitHub Pages project path, so the site builds image URLs with `assetUrl()` (`./images/...`); pages load WebP copies (`public/images/**/web/`, made by `scripts/optimize-visual-assets.py`) and never the PNG originals, which are kept; the hero model is on a blush disc in the centre of a three-zone hero (the reference layout), not simply on the right; the model's shirt is left unbranded; and every place the images appear carries a visible AI-generated note. The current state is in `docs/ASSET-MANIFEST.md`.

---

# Omni Home Service — visual asset handoff

This pack contains 11 separate service-catalog images and one transparent hero-model PNG.

## Placement in the repository

Copy the `public/` folder into the root of the Vite project and merge folders (do not overwrite existing files).

- Service catalog images: `public/images/services/`
- Hero cutout: `public/images/hero/omni-hero-model.png`

Use these public paths in the frontend:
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
- `/images/hero/omni-hero-model.png`

## Image usage

- The 11 service images are individual 4:3 promotional catalog visuals (1448 × 1086 px).
- The hero model is a portrait RGBA PNG (1086 × 1448 px) with transparency. Use `object-fit: contain`, preserve its aspect ratio, and do not crop the head, hands, or equipment.
- On desktop, place the hero copy and CTA on the left and the model on the right. On mobile, stack the copy first and model below it; keep CTA buttons easy to tap.
- Use service images in the matching service cards/catalog sections. Keep a consistent 4:3 frame with `object-fit: cover` only if the entire subject and category title remain visible. Prefer `contain` where the embedded title could be clipped.
- Do not use composite collage images as individual service assets.
- Do not use the generated model/catalog visuals as evidence of actual completed customer jobs. They are illustrative AI-generated promotional imagery.

## Branding restrictions

- Do not treat any AI-rendered logo or text on clothing as the official Omni logo.
- Use the approved original Omni logo asset already maintained in the repository for the site header/footer and other brand placements.
- Do not invent or redraw the logo. If adding the official logo to the hero model's shirt is not technically clean, leave the shirt unbranded rather than distort the logo.
- Do not overwrite existing approved logos, favicon assets, or business-supplied brand files.

## Quality and QA

- Confirm every asset exists and loads in the production build.
- Test desktop and mobile layouts; check hero model transparency and prevent overflow.
- Check all 11 category labels against the client's supplied list.
- Add descriptive alt text; mark decorative imagery with empty alt text where appropriate.
- Optimize copies for web (WebP/AVIF derivatives may be generated while retaining these PNG originals). Do not replace originals without preserving the source files.
