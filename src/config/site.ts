import { propertySummary, serviceHeadline } from '../data/services'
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
  // Built from src/data/services.ts so the metadata always matches the services on the page.
  title: `${serviceHeadline} in ${business.city} | ${business.name}`,
  description: `Professional deep cleaning in ${business.city} for ${propertySummary}. Call or WhatsApp ${phoneDisplay}.`,
  socialDescription: `${serviceHeadline} in ${business.city}. Call or WhatsApp ${phoneDisplay}.`,
  /** Link preview image, relative to the site URL (see src/config/brand.ts). */
  socialImage: socialPreview.src,
  socialImageWidth: socialPreview.width,
  socialImageHeight: socialPreview.height,
  socialImageAlt: socialPreview.alt,
} as const
