# Omni Home Service

Premium, responsive static website for Omni Home Service, Hyderabad.

## Project status
First homepage concept built and organized into components, sections and data files. Brand identity, the service catalogue and production content are pending client approval.

## Confirmed business details
- **Business:** Omni Home Service
- **Email:** omnihomeservice1@gmail.com
- **Phone:** 07842306364 (also on WhatsApp)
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
Requires Node.js 22 or newer (CI builds with Node 22).
```bash
npm ci
npm run dev
```
`npm ci` installs the exact versions pinned in `package-lock.json`. Use `npm install <package>` only when adding or upgrading a dependency, and commit the updated lockfile.

## Production checks
```bash
npm run typecheck
npm run build
npm run preview
```
`npm run build` also pre-renders the page to static HTML and generates the SEO tags, structured data, `sitemap.xml` and `robots.txt` from `src/config/site.ts` and `src/config/business.ts` (details in `docs/engineering/ARCHITECTURE.md`).

## GitHub Pages
**Settings → Pages → Build and deployment → Source** is set to **GitHub Actions** (enabled 30 Nov 2026). Do not add the suggested "Jekyll" or "Static HTML" workflows; the project's own workflow already builds the site.

Every push to `main` runs `.github/workflows/deploy.yml`, which installs with `npm ci`, builds and deploys `dist/` to https://dream-debugger-dev.github.io/omni-home-service/. It can also be started by hand from the **Actions** tab (**Run workflow**).

The Vite base path is relative (`./`) to support both the repository Pages URL and the final custom domain.

## Custom domain
The domain has not been purchased. Once confirmed:
1. Add it under **Settings → Pages → Custom domain**.
2. Configure the DNS records provided by GitHub for the selected domain.
3. Wait for DNS verification and enable **Enforce HTTPS**.
4. Set `website` in `src/config/business.ts` and push; canonical URL, sitemap, robots.txt and structured data update automatically (see `docs/engineering/DOMAIN_SETUP.md`).

Do not add a placeholder CNAME or invent DNS records.

## Content integrity
Do not publish invented prices, years of experience, ratings, testimonials, guarantees, certifications, service areas or opening hours. Confirm all business claims and use approved client assets before launch.

## Repository structure

```text
omni-home-service/
├── .github/workflows/deploy.yml   # Build and deploy to GitHub Pages
├── public/                        # Copied to dist/ as-is
│   ├── assets/branding/           # Approved logo files (pending)
│   ├── assets/images/             # Approved, optimized photos (pending)
│   ├── favicon.svg, icon-*.png    # Temporary icons from the placeholder wordmark
│   ├── site.webmanifest
│   └── social-preview.png         # 1200×630 link-preview image
├── scripts/prerender.mjs          # Build step: static HTML, SEO tags, sitemap, robots.txt
├── src/
│   ├── main.tsx                   # Browser entry: hydrates the pre-rendered HTML
│   ├── entry-server.tsx           # Build-time render entry
│   ├── App.tsx                    # Shell: top bar, header, page, footer
│   ├── config/business.ts         # Confirmed business facts (single source)
│   ├── config/site.ts             # Search settings: URL, title, description, social image
│   ├── data/                      # Page content: navigation, services, FAQs, steps
│   ├── lib/                       # Helpers: contact links, SEO tags, class names
│   ├── hooks/                     # Reusable React hooks
│   ├── components/
│   │   ├── layout/                # TopBar, SiteHeader, SiteFooter
│   │   └── ui/                    # Wordmark, Eyebrow, EnquiryLink
│   ├── sections/                  # Homepage sections (Hero, Services, FAQ, …)
│   ├── pages/HomePage.tsx         # Composes the sections
│   └── styles/
│       ├── index.css              # Imports the partials in cascade order
│       ├── tokens.css, base.css, motion.css
│       ├── components/            # Shared typography, buttons, links, wordmark
│       ├── layout/                # Shell, top bar, header, footer
│       └── sections/              # One file per homepage section
├── docs/                          # All project documents (index: docs/README.md)
│   ├── product/                   # Brief, PRD, content strategy, journeys, client checklist
│   ├── design/                    # Design brief, design system, wireframe, responsive rules
│   ├── engineering/               # Architecture, components, navigation flow, domain setup
│   ├── seo/                       # SEO strategy
│   └── delivery/                  # Implementation plan, Kiro handoff
├── AGENTS.md                      # Instructions for coding agents
├── index.html
├── package.json / package-lock.json
├── vite.config.ts
└── tsconfig*.json
```

## Project documents

`docs/README.md` lists every document and what it is for. Before major implementation changes, review:
- `docs/product/PRD.md`: product goals, scope, requirements and acceptance criteria
- `docs/design/DESIGN_BRIEF.md`: visual identity proposal, typography, responsive behaviour and accessibility
- `docs/engineering/SITE_NAVIGATION_FLOW.md`: sitemap, user journeys, navigation destinations, stack and hosting
- `docs/delivery/IMPLEMENTATION_PLAN.md`: phased delivery, QA and launch checklist

These documents distinguish confirmed client facts from proposals and pending client approvals. `AGENTS.md` holds the coding-agent instructions and `docs/delivery/KIRO_HANDOFF.md` the next Kiro steps.
