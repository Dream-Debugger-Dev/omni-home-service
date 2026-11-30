# Omni Home Service

Premium, responsive static website for Omni Home Service, Hyderabad.

## Project status
Foundation initialized. Full brand identity and production website content are pending client approval.

## Confirmed business details
- **Business:** Omni Home Service
- **Email:** omnihomeservice1@gmail.com
- **Phone:** 07842306364
- **Location:** Hyderabad, Telangana, India
- **Repository:** Public
- **Hosting target:** GitHub Pages
- **Domain:** To be purchased; final domain not yet selected

## Stack
- React + TypeScript
- Vite
- Tailwind CSS
- Motion for React
- Lucide React
- GitHub Actions + GitHub Pages

## Local development
```bash
npm install
npm run dev
```

## Production checks
```bash
npm run typecheck
npm run build
npm run preview
```

## GitHub Pages
1. Open repository **Settings → Pages**.
2. Select **GitHub Actions** as the build and deployment source.
3. Push to `main`; the workflow at `.github/workflows/deploy.yml` builds and deploys `dist/`.

The Vite base path is relative (`./`) to support both the repository Pages URL and the final custom domain.

## Custom domain
The domain has not been purchased. Once confirmed:
1. Add it under **Settings → Pages → Custom domain**.
2. Configure the DNS records provided by GitHub for the selected domain.
3. Wait for DNS verification and enable **Enforce HTTPS**.
4. Update canonical metadata, sitemap and robots.txt to the confirmed domain.

Do not add a placeholder CNAME or invent DNS records.

## Content integrity
Do not publish invented prices, years of experience, ratings, testimonials, guarantees, certifications, service areas or opening hours. Confirm all business claims and use approved client assets before launch.

## Repository structure

```text
omni-home-service/
├── .github/workflows/deploy.yml
├── public/
│   ├── assets/
│   │   ├── branding/
│   │   └── images/
│   └── robots.txt
├── src/
│   ├── components/
│   ├── config/business.ts
│   ├── data/
│   ├── hooks/
│   ├── lib/
│   ├── pages/
│   ├── sections/
│   ├── styles/index.css
│   ├── App.tsx
│   └── main.tsx
├── docs/
│   ├── ARCHITECTURE.md
│   ├── CLIENT_CONTENT_CHECKLIST.md
│   ├── COMPONENT_ARCHITECTURE.md
│   ├── DOMAIN_SETUP.md
│   ├── RESPONSIVE_GUIDELINES.md
│   └── USER_JOURNEYS.md
├── AGENTS.md
├── CONTENT_STRATEGY.md
├── DESIGN_SYSTEM.md
├── DEVELOPMENT_PLAN.md
├── PROJECT_BRIEF.md
├── SEO_STRATEGY.md
├── package.json
├── vite.config.ts
└── tsconfig*.json
```

See `docs/ARCHITECTURE.md` for layer responsibilities, `docs/HOMEPAGE_WIREFRAME.md` for the page blueprint, `docs/KIRO_HANDOFF.md` for the next Kiro steps and `AGENTS.md` for coding-agent instructions.

## Core project documents

Before major implementation changes, review these four planning documents:
- `PRD.md` — product goals, scope, requirements and acceptance criteria
- `DESIGN_BRIEF.md` — visual identity proposal, typography, responsive behaviour and accessibility
- `SITE_NAVIGATION_FLOW.md` — sitemap, user journeys, navigation destinations, stack and hosting
- `IMPLEMENTATION_PLAN.md` — phased delivery, QA and launch checklist

These documents distinguish confirmed client facts from proposals and pending client approvals.
