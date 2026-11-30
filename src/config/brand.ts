import type { ImageAsset } from '../lib/assets'
import { phoneDisplay } from '../lib/contact'
import { business } from './business'

/**
 * Brand artwork used by the site. Sources are the client-supplied PNGs in
 * public/assets/branding/ (see docs/ASSET-MANIFEST.md); the site loads the
 * web-sized copies in public/assets/branding/web/ made by
 * scripts/optimize-brand-assets.py. Keep width and height in step with the
 * sizes that script prints, so images reserve their space and never shift the page.
 */
const web = 'assets/branding/web'

export const brand = {
  /** Header, on white. */
  horizontalLogo: { src: `${web}/omni-horizontal-logo-480w.webp`, width: 480, height: 168, alt: business.name },
  /** Main full-colour lockup, on white or blush. */
  primaryLogo: { src: `${web}/omni-primary-logo-480w.webp`, width: 480, height: 544, alt: `${business.name}: home deep cleaning service. A clean home, a healthy home.` },
  /** White lockup for charcoal surfaces (footer). */
  logoOnDark: { src: `${web}/omni-full-logo-white-360w.webp`, width: 360, height: 408, alt: business.name },
  /** Decorative only: the red house-and-broom mark. */
  brandMarkRed: { src: `${web}/omni-brand-mark-red-320w.webp`, width: 320, height: 324, alt: '' },
  /** Decorative only; the artwork is already about 10% opacity. */
  watermark: { src: `${web}/omni-watermark-red-400w.webp`, width: 400, height: 354, alt: '' },
  /** The client's business card (front), shown as a contact card. */
  businessCard: {
    src: `${web}/omni-business-card-front-840w.webp`,
    width: 840,
    height: 480,
    alt: `${business.name} business card: contact us by call or WhatsApp on ${phoneDisplay} or email ${business.email}. A clean home, a healthy home. Professional home deep cleaning.`,
  },
  /** The WhatsApp profile picture, shown on the WhatsApp contact card. */
  whatsappProfile: { src: `${web}/omni-whatsapp-profile-192w.webp`, width: 192, height: 192, alt: `${business.name} logo` },
} satisfies Record<string, ImageAsset>

/** Square logo on white for structured data. */
export const schemaLogo = `${web}/omni-logo-512.png`

/** 1200x630 link preview built from omni-social-media-cover-banner.png. */
export const socialPreview = {
  src: `${web}/omni-social-preview-1200x630.png`,
  width: 1200,
  height: 630,
  alt: `${business.name}: a clean home, a healthy home. Professional home deep cleaning for sofa, kitchen, bathroom and windows. Call or WhatsApp ${phoneDisplay}.`,
} satisfies ImageAsset
