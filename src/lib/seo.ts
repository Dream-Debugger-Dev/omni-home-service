import { schemaLogo } from '../config/brand'
import { business } from '../config/business'
import { site } from '../config/site'
import { faqs } from '../data/faqs'
import { services } from '../data/services'
import { phoneE164 } from './contact'

/** Pages listed in the sitemap, relative to the site URL. */
export const sitePages = [''] as const

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

const absoluteUrl = (relativePath: string) => new URL(relativePath, site.url).href

/**
 * schema.org data for search engines. Only confirmed facts belong here:
 * no ratings, reviews, prices, opening hours or street address until the client supplies them.
 * One Service node per approved service (names only, no descriptions, prices or claims).
 */
export function structuredData() {
  const businessId = `${site.url}#business`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LocalBusiness',
        '@id': businessId,
        name: business.name,
        description: site.description,
        url: site.url,
        logo: { '@type': 'ImageObject', url: absoluteUrl(schemaLogo), width: 512, height: 512 },
        image: [absoluteUrl(site.socialImage), absoluteUrl(schemaLogo)],
        telephone: phoneE164,
        email: business.email,
        address: {
          '@type': 'PostalAddress',
          addressLocality: business.city,
          addressRegion: business.region,
          addressCountry: business.countryCode,
        },
        areaServed: { '@type': 'City', name: business.city },
      },
      ...services.map((service) => ({
        '@type': 'Service',
        '@id': `${site.url}#service-${service.id}`,
        name: service.title,
        serviceType: service.title,
        provider: { '@id': businessId },
        areaServed: { '@type': 'City', name: business.city },
      })),
      {
        '@type': 'WebSite',
        '@id': `${site.url}#website`,
        url: site.url,
        name: business.name,
        inLanguage: site.language,
        publisher: { '@id': businessId },
      },
      {
        '@type': 'FAQPage',
        '@id': `${site.url}#faq`,
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
    ],
  }
}

/** Keeps "</script>" and HTML comments from ending the JSON-LD block early. */
const jsonForScript = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c')

/** Title, description, canonical, social and structured-data tags for the page head. */
export function headTags(): string {
  const image = absoluteUrl(site.socialImage)
  return [
    `<title>${escapeHtml(site.title)}</title>`,
    `<meta name="description" content="${escapeHtml(site.description)}" />`,
    `<link rel="canonical" href="${escapeHtml(site.url)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escapeHtml(business.name)}" />`,
    `<meta property="og:locale" content="${site.locale}" />`,
    `<meta property="og:url" content="${escapeHtml(site.url)}" />`,
    `<meta property="og:title" content="${escapeHtml(site.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(site.socialDescription)}" />`,
    `<meta property="og:image" content="${escapeHtml(image)}" />`,
    `<meta property="og:image:type" content="image/png" />`,
    `<meta property="og:image:width" content="${site.socialImageWidth}" />`,
    `<meta property="og:image:height" content="${site.socialImageHeight}" />`,
    `<meta property="og:image:alt" content="${escapeHtml(site.socialImageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(site.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(site.socialDescription)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(image)}" />`,
    `<meta name="twitter:image:alt" content="${escapeHtml(site.socialImageAlt)}" />`,
    `<script type="application/ld+json">${jsonForScript(structuredData())}</script>`,
  ].join('\n    ')
}

export function sitemapXml(lastModified: string): string {
  const urls = sitePages
    .map((page) => `  <url>\n    <loc>${escapeHtml(absoluteUrl(page))}</loc>\n    <lastmod>${lastModified}</lastmod>\n  </url>`)
    .join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
}

/** Crawlers only read robots.txt at a host root, so this takes effect once the custom domain is live. */
export function robotsTxt(): string {
  return `User-agent: *\nAllow: /\n\nSitemap: ${absoluteUrl('sitemap.xml')}\n`
}
