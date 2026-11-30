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
  title: `Home Cleaning Services in Hyderabad | ${business.name}`,
  description: `Home cleaning and maintenance in ${business.city}. Call or WhatsApp ${business.name} on ${business.phone}, or email us, to talk through what your space needs.`,
  socialDescription: `Home cleaning and maintenance in ${business.city}. Call or WhatsApp ${business.phone}.`,
  socialImage: 'social-preview.png',
  socialImageAlt: `${business.name}: home cleaning in ${business.city}. Call or WhatsApp ${business.phone}.`,
} as const
