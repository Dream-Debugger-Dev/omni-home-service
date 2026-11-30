# Kiro Handoff — Omni Home Service

The repository already contains the first coded homepage concept. Do not recreate it from scratch.

## First actions
1. Run `git pull origin main` to fetch the latest remote commits.
2. Read `AGENTS.md`, `PROJECT_BRIEF.md`, `DESIGN_SYSTEM.md`, `DEVELOPMENT_PLAN.md` and `docs/HOMEPAGE_WIREFRAME.md`.
3. Run `npm install`.
4. Run `npm run typecheck` and `npm run build`.
5. Fix any genuine compile or accessibility issues before adding new visual features.
6. Run `npm run dev` and review the page at mobile, tablet and desktop widths.

## Current implementation
- `src/App.tsx`: complete first homepage concept with header, hero, service enquiry cards, approach, about, FAQ accordion, contact CTA and footer.
- `src/styles/index.css`: responsive visual system and page styling.
- `src/config/business.ts`: single source for confirmed business details.
- `index.html`: title, description and social metadata.

## Important constraints
- The proposed palette is Forest / Warm Ivory / Citrus / Sage. It is not yet client-approved.
- The wordmark is temporary. Do not invent or finalize the logo.
- Remote Unsplash images are editorial placeholders, not actual Omni customer work.
- Broad service categories are enquiry pathways. Confirm exact offerings and inclusions with the client.
- Do not invent testimonials, ratings, pricing, guarantees, years of experience, certifications, hours or exact service areas.
- Do not add backend, database, booking portal or payment integration to this static website without a new scope decision.
- Preserve GitHub Pages deployment and the relative Vite base path `./`.

## Suggested next tasks
1. Resolve typecheck/build errors if any.
2. Review mobile menu, FAQ interaction, contact links and keyboard focus.
3. Replace remote illustrative images with client-approved assets when received.
4. Prepare a client review preview and record feedback before changing the approved direction.
