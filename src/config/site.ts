import { phoneDisplay } from '../lib/contact'
import { socialPreview } from './brand'
import { business } from './business'

/** GitHub Pages address, used until the custom domain is connected. */
const pagesUrl = 'https://dream-debugger-dev.github.io/omni-home-service/'

const withTrailingSlash = (url: string) => (url.endsWith('/') ? url : `${url}/`)

/**
 * Search and sharing settings. Canonical URL, sitemap, robots.txt, social tags and
 * structured data are all generated from these values at build time.
 */
export const site = {
  url: withTrailingSlash(business.website || pagesUrl),
  language: 'en-IN',
  locale: 'en_IN',
  title: `Home Deep Cleaning Services in ${business.city} | ${business.name}`,
  description: `Professional home deep cleaning in ${business.city}: sofa, kitchen, bathroom and window cleaning. Call or WhatsApp ${business.name} on ${phoneDisplay}.`,
  socialDescription: `Professional home deep cleaning in ${business.city}. Call or WhatsApp ${phoneDisplay}.`,
  /** Link preview image, relative to the site URL (see src/config/brand.ts). */
  socialImage: socialPreview.src,
  socialImageWidth: socialPreview.width,
  socialImageHeight: socialPreview.height,
  socialImageAlt: socialPreview.alt,
} as const
