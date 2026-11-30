// Build step 3 of 3 (see "build" in package.json):
// writes the server-rendered page and the generated SEO tags into dist/index.html,
// then generates dist/sitemap.xml and dist/robots.txt from src/config.
import { readFile, rm, writeFile } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = `${root}dist/`
const ssrDir = `${root}dist-ssr/`

const { render, headTags, sitemapXml, robotsTxt } = await import(pathToFileURL(`${ssrDir}entry-server.js`).href)

const templatePath = `${dist}index.html`
const template = await readFile(templatePath, 'utf8')

const headPattern = /<!--head:start-->[\s\S]*?<!--head:end-->/
const rootMarker = '<div id="root"></div>'
if (!headPattern.test(template) || !template.includes(rootMarker)) {
  throw new Error('dist/index.html is missing the <!--head:start--> ... <!--head:end--> block or an empty <div id="root"></div>.')
}

const html = template
  .replace(headPattern, () => headTags())
  .replace(rootMarker, () => `<div id="root">${render()}</div>`)

await writeFile(templatePath, html)
await writeFile(`${dist}sitemap.xml`, sitemapXml(new Date().toISOString().slice(0, 10)))
await writeFile(`${dist}robots.txt`, robotsTxt())
await rm(ssrDir, { recursive: true, force: true })

console.log('prerendered dist/index.html, wrote dist/sitemap.xml and dist/robots.txt')
