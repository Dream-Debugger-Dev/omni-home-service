import type { ImageAsset } from '../lib/assets'

/**
 * The visual asset pack supplied on 7 Dec 2026 (docs/ASSET-MANIFEST.md): 11 service images
 * (see src/data/services.ts) and one transparent hero model. They are AI-generated, illustrative
 * promotional images. They do not show Omni's team or any completed job, and must never be
 * presented as either. The originals live in public/images/; pages load only the web copies made
 * by scripts/optimize-visual-assets.py.
 */
const hero = 'images/hero/web'

/**
 * The smiling cleaning professional on a transparent background (portrait, 3:4).
 * Always shown with `object-fit: contain`, never cropped. It is decorative: the page text carries
 * the message, and the visible caption (`imageDisclosure.hero`) says what the picture is.
 */
export const heroModel = {
  src: `${hero}/omni-hero-model-810w.webp`,
  width: 810,
  height: 1080,
  alt: '',
  variants: [
    { src: `${hero}/omni-hero-model-540w.webp`, width: 540 },
    { src: `${hero}/omni-hero-model-810w.webp`, width: 810 },
    { src: `${hero}/omni-hero-model-1086w.webp`, width: 1086 },
  ],
  sizes: '(max-width: 899px) 90vw, 360px',
} satisfies ImageAsset

/** Visible wording that keeps the AI-generated imagery honest. Change it here, in one place. */
export const imageDisclosure = {
  /** Small caption under the hero model. */
  hero: 'Illustrative AI-generated image.',
  /** Note under the service cards, the gallery and the About collage. */
  note: 'Images are illustrative AI-generated visuals. They do not show Omni’s team or completed jobs.',
} as const
