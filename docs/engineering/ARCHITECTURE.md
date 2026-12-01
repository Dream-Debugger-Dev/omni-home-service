# Architecture

## Runtime flow
Browser → pre-rendered static HTML (`dist/index.html`) and Vite-built assets → React hydrates the HTML and takes over interaction.

## Build pipeline (`npm run build`)
1. `tsc -b`: type check.
2. `vite build`: client bundle in `dist/`, from `index.html` and `src/main.tsx`.
3. `vite build --ssr src/entry-server.tsx --outDir dist-ssr`: a Node build of the same React tree.
4. `node scripts/prerender.mjs`: renders the page to HTML, replaces the `<!--head:start-->…<!--head:end-->` block in `dist/index.html` with the tags from `src/lib/seo.ts`, writes `dist/sitemap.xml` and `dist/robots.txt`, and deletes `dist-ssr/`.

This is build-time rendering only: the output is still static files on GitHub Pages, with no server at runtime. `src/main.tsx` hydrates the pre-rendered HTML and falls back to a normal render on the dev server, where the root is empty. Anything rendered must give the same result at build time and in the browser; where it can't (the footer year), mark the element `suppressHydrationWarning`.

## Layers
- `src/config`: confirmed business settings (`business.ts` is the single source of contact details), brand artwork (`brand.ts`: every logo, mark and card image with its size and alt text) and search settings (`site.ts`: URL, title, description, social image)
- `src/entry-server.tsx` and `scripts/prerender.mjs`: build-time rendering (see above)
- `src/data`: structured content kept separate from presentation (navigation with the canonical section ids, services, FAQs, the three trust statements, process steps, the Google rating snapshot)
- `src/lib`: small shared utilities (`contact.ts` builds every contact link, including WhatsApp; `assets.ts` builds image URLs; `seo.ts` builds head tags, structured data, sitemap and robots.txt; `format.ts` formats dates without Intl so server and browser agree; `classNames.ts` joins class names)
- `src/hooks`: reusable React hooks
- `src/components/ui`: small reusable pieces (brand image, Google rating badge, sparkle, eyebrow label, enquiry link)
- `src/components/layout`: page chrome shared by every page (top bar, header, footer)
- `src/sections`: homepage content sections, one component per section
- `src/pages`: page-level composition (`HomePage.tsx`); new pages go here if approved
- `src/styles`: global styles and design tokens, split into partials (see below)
- `public/assets`: `branding/` (the client's original brand kit, not loaded by pages), `branding/web/` (generated web copies the pages load), `services/` (catalogue illustrations), `images/` (approved photography, none yet)
- `scripts/optimize-brand-assets.py`: regenerates `branding/web/` and the favicons from the originals

Dependencies point one way: pages → sections → components → lib / data / config.

## Styles
`src/styles/index.css` loads the web fonts and Tailwind, then imports the partials in cascade order:
1. `tokens.css`: colour variables (the logo-derived palette)
2. `base.css`: element defaults, focus ring, selection colour
3. `components/`: shared typography, buttons, links, logo sizing
4. `layout/`: page shell, top bar, header, footer
5. `sections/`: one file per homepage section
6. `motion.css`: entrance and ambient animation (only for visitors who have not asked for reduced motion), then the reduced-motion override, last so it wins

Each partial ends with its own responsive overrides (`max-width: 900px`, then `max-width: 680px`). Keep a rule in the file of the section it styles; shared rules belong in `components/`.

## Deployment
GitHub Actions installs the locked dependencies with `npm ci`, runs the production build and publishes the `dist/` directory to GitHub Pages.

## Constraints
Initial release is static-only. Contact actions use mailto and tel links. No API keys, secrets or server-side functionality are required.
