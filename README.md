# Omni Home Service

Static, responsive cleaning-services website for Omni Home Service, Hyderabad. The client-selected reference is https://urbanprodeepcleaning.com/; use it for broad service-site direction only, with original Omni branding and implementation.

## Current direction
- Cleaning-services-focused website (not general home maintenance).
- Original client Omni logo and logo-derived red / charcoal / white palette.
- Four service categories shown in client screenshots: Sofa & Upholstery, Kitchen, Bathroom and Window Cleaning.
- Google rating displayed manually as 5.0 / 27 reviews from the supplied 30 Nov 2026 screenshot; linked to the Google Business Profile. Not live.
- No paid APIs, backend, database, Worker or billing for v1.
- GitHub Pages hosting; custom domain pending.

## Confirmed contact details
- Business: Omni Home Service
- Email: omnihomeservice1@gmail.com
- Phone: 07842306364
- WhatsApp: same number, confirmed
- Location context: Hyderabad, Telangana, India
- Google profile: https://maps.app.goo.gl/5rsidWr5NEthbYHBA

## Stack
React + TypeScript + Vite + Tailwind CSS v4 + Lucide React. GitHub Actions deploys static `dist/` to GitHub Pages. Build-time prerender and SEO generation are retained.

## Local development
Requires Node.js 22 or newer.
```bash
git pull origin main
npm ci
npm run dev
```

## Production checks
```bash
npm run typecheck
npm run build
npm run preview
```

## GitHub Pages
Repository: https://github.com/Dream-Debugger-Dev/omni-home-service  
Current preview: https://dream-debugger-dev.github.io/omni-home-service/  
Workflow: `.github/workflows/deploy.yml`  
Vite base path must remain relative: `./`.

## Brand asset
The original Omni logo was supplied in the conversation but has not yet been committed to `public/assets/branding/`. Add the original PNG there before claiming logo integration. Do not recreate it or replace it with an AI-generated mark.

## Core documents
- `AGENTS.md`: coding-agent rules and client direction
- `docs/product/PRD.md`: goals, scope and acceptance criteria
- `docs/design/DESIGN_BRIEF.md`: red identity, responsive and visual direction
- `docs/engineering/SITE_NAVIGATION_FLOW.md`: sitemap, user journeys and static architecture
- `docs/delivery/IMPLEMENTATION_PLAN.md`: redesign, QA and launch checklist
- `docs/delivery/KIRO_HANDOFF.md`: exact instructions for the next Kiro session

See `docs/README.md` for the full document index.

## Content integrity
Do not invent prices, testimonials, review quotes, experience years, guarantees, certifications, service areas, inclusions or business hours. The 5.0 / 27 Google rating is a manually maintained screenshot snapshot, not a live feed. Use approved/licensed cleaning imagery; do not imply stock images show Omni's actual staff or completed jobs.
