# Architecture

## Runtime flow
Browser → Vite-built static assets → React application.

## Layers
- `src/config`: confirmed business settings and future site configuration
- `src/components`: reusable interface components
- `src/sections`: homepage content sections
- `src/pages`: page-level composition if additional pages are approved
- `src/data`: structured content kept separate from presentation
- `src/hooks`: reusable React hooks
- `src/lib`: small shared utilities
- `src/styles`: global styles and design tokens
- `public/assets`: static images, icons and brand assets

## Deployment
GitHub Actions installs dependencies, runs the production build and publishes the `dist/` directory to GitHub Pages.

## Constraints
Initial release is static-only. Contact actions use mailto and tel links. No API keys, secrets or server-side functionality are required.
