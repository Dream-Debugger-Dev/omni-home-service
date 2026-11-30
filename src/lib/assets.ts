/**
 * URL of a file in public/, relative to the page (matches Vite's `base: './'`).
 * Works on the GitHub Pages project path (/omni-home-service/) and on a custom domain.
 *
 * Do not use `import.meta.env.BASE_URL` here: Vite's server-side build (the pre-render
 * step) resolves a relative base to "/", which would write root-relative URLs into the
 * HTML that 404 on a project site. And never hard-code a leading "/" for public files.
 *
 * This is correct while the site is a single page at its base URL. If pages are ever
 * added at nested paths, switch to an absolute base instead.
 */
export function assetUrl(publicPath: string): string {
  return `./${publicPath.replace(/^\/+/, '')}`
}

export type ImageAsset = {
  /** Path inside public/, without a leading slash. */
  src: string
  width: number
  height: number
  alt: string
}
