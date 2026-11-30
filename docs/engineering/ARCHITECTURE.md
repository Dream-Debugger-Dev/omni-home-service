# Architecture

## Runtime flow
Browser → Vite-built static assets → React application.

## Layers
- `src/config`: confirmed business settings (`business.ts` is the single source of contact details)
- `src/data`: structured content kept separate from presentation (navigation, services, FAQs, approach steps)
- `src/lib`: small shared utilities (`contact.ts` builds every contact link; `classNames.ts` joins class names)
- `src/hooks`: reusable React hooks
- `src/components/ui`: small reusable pieces (wordmark, eyebrow label, enquiry link)
- `src/components/layout`: page chrome shared by every page (top bar, header, footer)
- `src/sections`: homepage content sections, one component per section
- `src/pages`: page-level composition (`HomePage.tsx`); new pages go here if approved
- `src/styles`: global styles and design tokens, split into partials (see below)
- `public/assets`: static images, icons and brand assets

Dependencies point one way: pages → sections → components → lib / data / config.

## Styles
`src/styles/index.css` loads the web fonts and Tailwind, then imports the partials in cascade order:
1. `tokens.css`: colour variables (proposed palette)
2. `base.css`: element defaults, focus ring, selection colour
3. `components/`: shared typography, buttons, links, wordmark
4. `layout/`: page shell, top bar, header, footer
5. `sections/`: one file per homepage section
6. `motion.css`: reduced-motion override, last so it wins

Each partial ends with its own responsive overrides (`max-width: 900px`, then `max-width: 680px`). Keep a rule in the file of the section it styles; shared rules belong in `components/`.

## Deployment
GitHub Actions installs the locked dependencies with `npm ci`, runs the production build and publishes the `dist/` directory to GitHub Pages.

## Constraints
Initial release is static-only. Contact actions use mailto and tel links. No API keys, secrets or server-side functionality are required.
