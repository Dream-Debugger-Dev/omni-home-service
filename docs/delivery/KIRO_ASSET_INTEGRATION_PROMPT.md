# Kiro Task — Integrate Omni Home Service Brand Assets

You are working in the existing repository `Dream-Debugger-Dev/omni-home-service`.

## Objective

Integrate the already-committed Omni Home Service PNG assets into the existing website correctly. First inspect the repository and its current implementation. Do not blindly rewrite the project or replace working architecture.

## Read first

1. `AGENTS.md` (if present)
2. `README.md`
3. `docs/ASSET-MANIFEST.md`
4. Existing product/design/engineering documentation, especially the PRD, design system, homepage wireframe, SEO strategy, site navigation flow, and implementation plan.

Follow repository instructions and preserve the existing React + TypeScript + Vite + Tailwind CSS v4 architecture, GitHub Pages deployment configuration, SEO/prerender setup, and existing working functionality.

## Asset inventory and required file organization

The supplied files are currently in `public/assets/branding/`.

Keep brand/marketing assets in `public/assets/branding/`.

Move these four service catalogue illustrations into `public/assets/services/` (create the directory if needed), preserving their filenames:

- `omni-catalogue-sofa-upholstery-cleaning.png`
- `omni-catalogue-kitchen-cleaning.png`
- `omni-catalogue-bathroom-cleaning.png`
- `omni-catalogue-window-cleaning.png`

Before moving, verify each source file exists. Do not delete or overwrite unrelated files. Update all code/docs references if any already exist.

Use `docs/ASSET-MANIFEST.md` as the source of truth for intended asset usage.

## Website integration requirements

1. Inspect current components and identify the actual header, hero, service cards, footer, favicon/head metadata and social metadata locations.
2. Use the horizontal Omni logo in the header where appropriate, maintaining its intrinsic ratio and using `object-contain`.
3. Use the primary/full logo variant in suitable brand sections; select black/white variant according to background contrast.
4. Use the red brand mark and low-opacity watermark only as restrained decorative elements. Maintain accessible text contrast.
5. Integrate the four service illustrations with their matching service cards/sections:
   - Sofa & Upholstery Cleaning
   - Kitchen Cleaning
   - Bathroom Cleaning
   - Window Cleaning
   These are designed illustrations, not real photographs. Do not label them as before/after photos, real customer results, or photographic evidence.
6. Inspect `omni-favicon-png-pack.zip`, extract/copy the appropriate favicon sizes into the public location expected by the current app, and update `index.html` metadata correctly. Keep the ZIP in branding as an archive if useful.
7. Update Open Graph/social preview metadata to use the existing social cover image if it is appropriate for the configured deployment base path.
8. Ensure asset URLs work on GitHub Pages, including the configured Vite `base` path. Avoid hard-coded root URLs if they break project-site deployments; use the project's existing asset URL conventions.
9. Do not introduce external image URLs, paid APIs, backend services, booking/payment flows, or new dependencies just to use these assets.
10. Keep mobile-first responsive layout and preserve the Omni red/black/white visual identity.

## Quality checks

- Verify every referenced asset path exists.
- Check for broken images and incorrect case-sensitive paths.
- Check logo aspect ratio and background contrast.
- Check mobile and desktop layout.
- Run the existing project checks, including `npm run typecheck` and `npm run build` if those scripts exist. Also run relevant lint/tests if configured.
- Do not claim checks passed unless you actually ran them.
- Fix any issues introduced by your changes.

## Deliverables

1. Integrate assets into the website.
2. Move the four service catalogue files into `public/assets/services/`.
3. Update favicon and social metadata where appropriate.
4. Update README/docs with the final asset paths and usage notes.
5. Provide a concise summary of changed files, checks run and results, and any remaining manual steps.

Do not stop after writing a plan. Implement the changes in the working tree and report the outcome.
