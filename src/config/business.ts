/**
 * Confirmed business facts. This file is the single source of truth for
 * contact details; never repeat them by hand in components.
 */
export const business = {
  name: 'Omni Home Service',
  email: 'omnihomeservice1@gmail.com',
  phone: '07842306364',
  whatsapp: true, // The phone number is on WhatsApp (confirmed 30 Nov 2026).
  location: 'Hyderabad, Telangana, India',
  city: 'Hyderabad',
  region: 'Telangana',
  countryCode: 'IN',
  website: '', // Custom domain with a trailing slash, e.g. 'https://example.com/', once purchased and connected.
} as const
