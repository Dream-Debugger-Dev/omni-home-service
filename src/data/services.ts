import type { LucideIcon } from 'lucide-react'
import { Bath, Briefcase, Building, CookingPot, HardHat, House, PanelsTopLeft, ShoppingBag, Sofa, TreePalm } from 'lucide-react'
import { CarpetIcon } from '../components/ui/CarpetIcon'
import type { ImageAsset } from '../lib/assets'

/**
 * The client-approved service categories (final list, 2 Dec 2026), in the client's order.
 * This file is the single place that defines them: the service cards, the hero chips, the
 * copy in the hero / About / footer, the page title and description, and the structured data
 * all read from here. Do not repeat category names by hand in components.
 *
 * Descriptions and their status (`descriptionStatus`):
 * - 'client-reference': kitchen, bathroom, window and sofa & upholstery keep the wording drafted
 *   from the client's reference screenshots. Leave them unchanged unless a correction is needed.
 * - 'pending-client-approval': the other seven (carpet and the six property types) are neutral
 *   factual drafts that state only the service name. The client has not approved them yet.
 * - 'client-approved': set this when the client approves or replaces a description.
 * Never add prices, guarantees, inclusions, results or other claims to any description. The
 * status is for the team and is not shown on the page.
 */
export const serviceIds = [
  'carpet-cleaning',
  'kitchen-cleaning',
  'bathroom-cleaning',
  'window-cleaning',
  'sofa-upholstery-cleaning',
  'house-deep-cleaning',
  'office-deep-cleaning',
  'apartment-deep-cleaning',
  'villa-deep-cleaning',
  'new-building-deep-cleaning',
  'shopping-mall-deep-cleaning',
] as const

export type ServiceId = (typeof serviceIds)[number]

/* ------------------------------------------------------------------------------------------
 * Service images: the one place to change when artwork is supplied or replaced.
 *
 * Every service now shows its picture from the visual asset pack of 7 Dec 2026 (AI-generated,
 * illustrative images, 4:3; see docs/ASSET-MANIFEST.md and src/config/visuals.ts for the
 * disclosure wording). A service with no entry would show a designed fallback tile (the service
 * icon on a blush disc), never a stock or unrelated picture.
 *
 * To add or replace a pack image:
 *   1. Put the PNG in public/images/services/<service id>.png (4:3; the pack is 1448 x 1086).
 *   2. Run python scripts/optimize-visual-assets.py. It writes the web copies the page loads
 *      (public/images/services/web/<id>-480w.webp and -960w.webp) and checks their quality.
 *   3. Add or edit the entry below. `alt` is required: describe the picture, not the service.
 *   4. Run npm run build. Every card frames its picture at 4:3, so proportions never change.
 *
 * To show a single custom file instead (for example one of the client's four catalogue
 * illustrations, which are still in public/assets/services/ and were never deleted), set `file`:
 *   'kitchen-cleaning': { alt: '...', file: 'assets/services/omni-catalogue-kitchen-cleaning.png', width: 1600, height: 1200 }
 * Such a file is loaded as it is, so keep it web-sized.
 * ---------------------------------------------------------------------------------------- */
export const serviceImageDir = 'images/services'

/** How wide a service picture is shown, in step with the grid in styles/sections/services.css. */
const serviceImageSizes = '(max-width: 639px) 104px, (max-width: 899px) 45vw, (max-width: 1239px) 30vw, 397px'

type ServiceImageSpec = {
  alt: string
  /** A single file in public/ to use as it is (no resized copies). Leave out for a pack image. */
  file?: string
  /** Pixel size of `file`. Defaults to 1600 x 1200. */
  width?: number
  height?: number
}

export const serviceImages: Partial<Record<ServiceId, ServiceImageSpec>> = {
  'carpet-cleaning': { alt: 'Illustration of a cleaner in a black uniform and red gloves using a vacuum tool on a carpet in a living room' },
  'kitchen-cleaning': { alt: 'Illustration of a cleaner in a black uniform and red gloves wiping a kitchen countertop with a cloth' },
  'bathroom-cleaning': { alt: 'Illustration of a cleaner in a black uniform and red gloves scrubbing a bathroom basin with a sponge' },
  'window-cleaning': { alt: 'Illustration of a cleaner in a black uniform and red gloves wiping a large window with a squeegee' },
  'sofa-upholstery-cleaning': { alt: 'Illustration of a cleaner in a black uniform and red gloves cleaning a sofa with a vacuum tool' },
  'house-deep-cleaning': { alt: 'Illustration of a cleaning team in black uniforms mopping, wiping and cleaning windows in a house living room' },
  'office-deep-cleaning': { alt: 'Illustration of a cleaning team in black uniforms vacuuming, wiping desks and cleaning glass in an office' },
  'apartment-deep-cleaning': { alt: 'Illustration of a cleaning team in black uniforms vacuuming, wiping and cleaning windows in an apartment' },
  'villa-deep-cleaning': { alt: 'Illustration of a cleaning team in black uniforms cleaning the living area of a villa beside a pool' },
  'new-building-deep-cleaning': { alt: 'Illustration of a cleaning team in black uniforms using a floor scrubbing machine and wiping surfaces in a large building' },
  'shopping-mall-deep-cleaning': { alt: 'Illustration of a cleaning team in black uniforms using a floor scrubbing machine in a shopping mall' },
}

function imageFor(id: ServiceId): ImageAsset | null {
  const spec = serviceImages[id]
  if (!spec) return null
  if (spec.file) {
    return { src: spec.file, width: spec.width ?? 1600, height: spec.height ?? 1200, alt: spec.alt }
  }
  const base = `${serviceImageDir}/web/${id}`
  return {
    src: `${base}-960w.webp`,
    width: 960,
    height: 720,
    alt: spec.alt,
    variants: [
      { src: `${base}-480w.webp`, width: 480 },
      { src: `${base}-960w.webp`, width: 960 },
    ],
    sizes: serviceImageSizes,
  }
}

/** Where a description stands (see the notes at the top of this file). Not shown on the page. */
export type DescriptionStatus = 'client-reference' | 'pending-client-approval' | 'client-approved'

export type Service = {
  id: ServiceId
  icon: LucideIcon
  title: string
  /** `area`: a room, item or surface. `property`: deep cleaning of a whole type of property. */
  kind: 'area' | 'property'
  /** Lowercase noun for running text (hero, About, footer, meta description). */
  label: string
  description: string
  descriptionStatus: DescriptionStatus
  /** Small tag above the title. A neutral category label; no claims. */
  note: string
  /** The client's illustration, or null until one is supplied (the card then shows a designed tile). */
  image: ImageAsset | null
  /** One-word label for the chips around the hero's brand mark (only the services in `heroChipOrder` need one). */
  short?: string
}

type ServiceDefinition = Omit<Service, 'image'>

const definitions: Record<ServiceId, ServiceDefinition> = {
  'carpet-cleaning': {
    id: 'carpet-cleaning',
    icon: CarpetIcon,
    title: 'Carpet Cleaning',
    kind: 'area',
    label: 'carpet',
    description: 'Professional deep cleaning for carpets. Tell us about your carpets and what they need.',
    descriptionStatus: 'pending-client-approval',
    note: 'Carpets',
  },
  'kitchen-cleaning': {
    id: 'kitchen-cleaning',
    icon: CookingPot,
    title: 'Kitchen Cleaning',
    kind: 'area',
    label: 'kitchen',
    description: 'Kitchen deep cleaning for areas such as chimneys, sinks, cabinets and countertops.',
    descriptionStatus: 'client-reference',
    note: 'Kitchen spaces',
    short: 'Kitchen',
  },
  'bathroom-cleaning': {
    id: 'bathroom-cleaning',
    icon: Bath,
    title: 'Bathroom Cleaning',
    kind: 'area',
    label: 'bathroom',
    description: 'Bathroom cleaning focused on dirt, grime, mould and hard-water stains.',
    descriptionStatus: 'client-reference',
    note: 'Bathroom spaces',
    short: 'Bathroom',
  },
  'window-cleaning': {
    id: 'window-cleaning',
    icon: PanelsTopLeft,
    title: 'Window Cleaning',
    kind: 'area',
    label: 'window',
    description: 'Cleaning for windows and glass, with a focus on a clear, streak-free finish.',
    descriptionStatus: 'client-reference',
    note: 'Windows & glass',
    short: 'Windows',
  },
  'sofa-upholstery-cleaning': {
    id: 'sofa-upholstery-cleaning',
    icon: Sofa,
    title: 'Sofa & Upholstery Cleaning',
    kind: 'area',
    label: 'sofa & upholstery',
    description: 'Deep cleaning for sofas and upholstery, with attention to dirt, stains and odours.',
    descriptionStatus: 'client-reference',
    note: 'Soft furnishings',
    short: 'Sofa',
  },
  'house-deep-cleaning': {
    id: 'house-deep-cleaning',
    icon: House,
    title: 'House Deep Cleaning',
    kind: 'property',
    label: 'houses',
    description: 'Professional deep cleaning for houses. Tell us about your home and what it needs.',
    descriptionStatus: 'pending-client-approval',
    note: 'Residential',
  },
  'office-deep-cleaning': {
    id: 'office-deep-cleaning',
    icon: Briefcase,
    title: 'Office Deep Cleaning',
    kind: 'property',
    label: 'offices',
    description: 'Professional deep cleaning for offices. Tell us about your office and what it needs.',
    descriptionStatus: 'pending-client-approval',
    note: 'Commercial',
  },
  'apartment-deep-cleaning': {
    id: 'apartment-deep-cleaning',
    icon: Building,
    title: 'Apartment Deep Cleaning',
    kind: 'property',
    label: 'apartments',
    description: 'Professional deep cleaning for apartments. Tell us about your apartment and what it needs.',
    descriptionStatus: 'pending-client-approval',
    note: 'Residential',
  },
  'villa-deep-cleaning': {
    id: 'villa-deep-cleaning',
    icon: TreePalm,
    title: 'Villa Deep Cleaning',
    kind: 'property',
    label: 'villas',
    description: 'Professional deep cleaning for villas. Tell us about your villa and what it needs.',
    descriptionStatus: 'pending-client-approval',
    note: 'Residential',
  },
  'new-building-deep-cleaning': {
    id: 'new-building-deep-cleaning',
    icon: HardHat,
    title: 'New Building Deep Cleaning',
    kind: 'property',
    label: 'new buildings',
    description: 'Professional deep cleaning for new buildings. Tell us about the building and what it needs.',
    descriptionStatus: 'pending-client-approval',
    note: 'New buildings',
  },
  'shopping-mall-deep-cleaning': {
    id: 'shopping-mall-deep-cleaning',
    icon: ShoppingBag,
    title: 'Shopping Mall Deep Cleaning',
    kind: 'property',
    label: 'shopping malls',
    description: 'Professional deep cleaning for shopping malls. Tell us about the property and what it needs.',
    descriptionStatus: 'pending-client-approval',
    note: 'Commercial',
  },
}

/** All services, in the client's order. */
export const services: Service[] = serviceIds.map((id) => ({ ...definitions[id], image: imageFor(id) }))

/**
 * The four services shown as chips around the hero's brand mark, as on the client's cover
 * banner. The order matches the four chip positions in styles/sections/hero.css
 * (.orbit-01 to .orbit-04). Each needs a `short` label.
 */
const heroChipOrder: ServiceId[] = ['sofa-upholstery-cleaning', 'kitchen-cleaning', 'bathroom-cleaning', 'window-cleaning']

export const heroServices: Array<Service & { short: string }> = heroChipOrder.map((id) => {
  const service = services.find((candidate) => candidate.id === id)
  if (!service?.short) throw new Error(`The hero chip for "${id}" needs a short label in src/data/services.ts`)
  return { ...service, short: service.short }
})

/** "a, b and c" */
export function joinList(items: string[]): string {
  if (items.length <= 1) return items.join('')
  return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`
}

const labelsOf = (kind: Service['kind']) => services.filter((service) => service.kind === kind).map((service) => service.label)

/** "houses, offices, apartments, villas, new buildings and shopping malls" */
export const propertySummary = joinList(labelsOf('property'))

/** "carpet, kitchen, bathroom, window and sofa & upholstery" (followed by the word "cleaning") */
export const areaSummary = joinList(labelsOf('area'))

/**
 * Short phrase for the page title, the social description and the footer. Deliberately general:
 * "Home & Office" left out the shopping mall and new-building services (decision of 2 Dec 2026).
 */
export const serviceHeadline = 'Deep Cleaning Services'
