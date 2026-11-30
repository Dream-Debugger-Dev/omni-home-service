# Kiro Handoff — Omni Home Service

The repository already contains the first coded homepage concept. Do not recreate it from scratch.

## First actions
1. Run `git pull origin main` to fetch the latest remote commits.
2. Read `AGENTS.md`, `docs/product/PROJECT_BRIEF.md`, `docs/design/DESIGN_SYSTEM.md`, `docs/delivery/IMPLEMENTATION_PLAN.md` and `docs/design/HOMEPAGE_WIREFRAME.md`.
3. Run `npm ci` (installs the versions pinned in `package-lock.json`).
4. Run `npm run typecheck` and `npm run build`.
5. Fix any genuine compile or accessibility issues before adding new visual features.
6. Run `npm run dev` and review the page at mobile, tablet and desktop widths.

## Current implementation
- `src/App.tsx`: page shell (top bar, header, homepage, footer).
- `src/pages/HomePage.tsx`: composes the homepage sections in `src/sections/` (hero, intro statement, services, approach, about, FAQ accordion, contact CTA).
- `src/components/layout/` and `src/components/ui/`: top bar, header with mobile menu, footer, wordmark, eyebrow label and email enquiry link.
- `src/data/`: navigation, service cards, FAQs and approach steps.
- `src/lib/contact.ts`: builds every `tel:` and `mailto:` link from `src/config/business.ts`.
- `src/styles/`: `index.css` imports the token, base, component, layout and section partials in cascade order.
- `src/config/business.ts`: single source for confirmed business details; `src/config/site.ts`: search settings.
- `npm run build` pre-renders the page (`src/entry-server.tsx`, `scripts/prerender.mjs`) and generates the head tags, structured data, sitemap.xml and robots.txt from `src/lib/seo.ts`. `index.html` only holds the placeholder block they replace.
- `public/`: temporary favicon, app icons, web manifest and social preview image.
- The 30 Nov 2026 reorganization moved code without changing the page: full-page renders at 320, 375, 768, 1024 and 1440 px matched the earlier build pixel for pixel.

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
