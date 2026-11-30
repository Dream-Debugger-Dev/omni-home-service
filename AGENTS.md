# AI Coding Instructions — Omni Home Service

## Project goal
Build an original, premium, responsive static marketing website for Omni Home Service in Hyderabad. The reference website is inspiration only; never copy its layout, visual identity, copy or assets.

## Stack and deployment constraints
- React + TypeScript + Vite.
- Tailwind CSS for styling.
- Lucide React for icons.
- Motion for React only where animation adds value.
- Deploy static output from `dist/` to GitHub Pages using the existing GitHub Actions workflow.
- Do not introduce runtime SSR, API routes, databases or backend dependencies for the initial scope. Build-time pre-rendering (`scripts/prerender.mjs`) is part of the static build: it writes plain HTML for search engines and needs no server.
- Preserve Vite's `base: './'` unless deployment strategy is explicitly revisited.

## Confirmed business configuration
Use `src/config/business.ts` as the single source of truth:
- Name: Omni Home Service
- Email: omnihomeservice1@gmail.com
- Phone: 07842306364
- Location: Hyderabad, Telangana, India

Do not duplicate contact details in multiple components.

## Content safety
Never fabricate prices, ratings, testimonials, customer counts, experience years, certifications, guarantees, service areas or operating hours. Mark unknown information as pending and ask for confirmation before publishing it.

## Design rules
- Create an original visual identity after client discovery.
- Do not finalize logo or palette prematurely.
- Prioritize mobile-first responsive design, clear hierarchy, generous spacing, readable typography and obvious contact CTAs.
- Use approved client photos where available; do not imply stock photos are actual client work.
- Respect reduced-motion settings and accessible contrast.

## Engineering rules
- Keep components focused and reusable.
- Use semantic HTML and accessible labels.
- Avoid unnecessary dependencies.
- Optimize images and avoid layout shifts.
- Ensure all navigation and contact links work.
- Run `npm run typecheck` and `npm run build` before declaring work complete.
- Title, description, canonical URL, social tags, structured data, sitemap.xml and robots.txt are generated at build time from `src/config/site.ts` and `src/config/business.ts` by `src/lib/seo.ts`. Change them there, never by hand in `index.html` or `public/`. Structured data may contain confirmed facts only.
- Rendered output must be the same at build time and in the browser (no random values, dates or `window` reads during render), or hydration fails.

## Workflow
Before implementing a major section, consult `docs/product/PROJECT_BRIEF.md`, `docs/delivery/IMPLEMENTATION_PLAN.md` and `docs/design/DESIGN_SYSTEM.md`. `docs/README.md` indexes every project document. Update documentation when decisions change. Do not silently change the approved stack or deployment model.

## Repository layout
- Root holds only `README.md`, `AGENTS.md`, build configuration and the `src/`, `public/`, `docs/` and `.github/` folders. New documents go into the matching `docs/` topic folder.
- `src/config` holds confirmed business facts, `src/data` holds page content, `src/lib` holds helpers, `src/components` holds reusable UI and layout, `src/sections` holds page sections and `src/pages` composes pages.
- Styles live in `src/styles`: `index.css` imports the partials in cascade order (tokens, base, shared components, layout, sections, motion). Each partial keeps its own responsive overrides at its end.
- Build contact links (`tel:`, `mailto:`, WhatsApp) through `src/lib/contact.ts`, never by hand.
