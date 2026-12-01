export type NavItem = {
  label: string
  href: string
}

/**
 * Canonical section ids, in page order (docs/engineering/SITE_NAVIGATION_FLOW.md):
 * top, trust, services, why-omni, about, faq, contact.
 * Each id is set on its section component; change one here and there together.
 */
export const sectionIds = {
  top: 'top',
  trust: 'trust',
  services: 'services',
  whyOmni: 'why-omni',
  about: 'about',
  faq: 'faq',
  contact: 'contact',
} as const

export const primaryNav: NavItem[] = [
  { label: 'Services', href: `#${sectionIds.services}` },
  { label: 'Why Omni', href: `#${sectionIds.whyOmni}` },
  { label: 'About', href: `#${sectionIds.about}` },
  { label: 'FAQs', href: `#${sectionIds.faq}` },
  { label: 'Contact', href: `#${sectionIds.contact}` },
]

export const footerNav: NavItem[] = [
  { label: 'Services', href: `#${sectionIds.services}` },
  { label: 'Why Omni', href: `#${sectionIds.whyOmni}` },
  { label: 'About Omni', href: `#${sectionIds.about}` },
  { label: 'FAQs', href: `#${sectionIds.faq}` },
  { label: 'Contact', href: `#${sectionIds.contact}` },
]
