export type NavItem = {
  label: string
  href: string
}

/**
 * Canonical section ids (docs/engineering/SITE_NAVIGATION_FLOW.md). The page order is
 * top, benefits, services, about, ticker, cta, gallery, stats, testimonials (hidden until
 * genuine ones exist), why-omni, faq, contact, then the footer.
 * Each id is set on its section component; change one here and there together.
 */
export const sectionIds = {
  top: 'top',
  trust: 'trust', // removed with TrustSection in the layout rework
  benefits: 'benefits',
  services: 'services',
  about: 'about',
  ticker: 'ticker',
  cta: 'cta',
  gallery: 'gallery',
  stats: 'stats',
  testimonials: 'testimonials',
  whyOmni: 'why-omni',
  faq: 'faq',
  contact: 'contact',
} as const

/** The header links and the footer's Quick links: the four sections of the reference navigation. */
export const primaryNav: NavItem[] = [
  { label: 'Home', href: `#${sectionIds.top}` },
  { label: 'About', href: `#${sectionIds.about}` },
  { label: 'Services', href: `#${sectionIds.services}` },
  { label: 'Contact', href: `#${sectionIds.contact}` },
]

export const footerNav: NavItem[] = primaryNav

/** Anchor of a single service card in the Services grid (the footer links to these). */
export const serviceAnchor = (serviceId: string) => `service-${serviceId}`
