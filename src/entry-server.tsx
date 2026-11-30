import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'

export { headTags, robotsTxt, sitemapXml } from './lib/seo'

/** Renders the page to HTML at build time (scripts/prerender.mjs); the browser then hydrates it. */
export function render(): string {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
