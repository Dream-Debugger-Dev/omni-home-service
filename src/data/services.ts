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
 * Service images: the one place to change when the client supplies artwork.
 *
 * A service card shows the picture listed here. A service with no entry gets a designed
 * fallback tile (the service icon on a blush disc), never a stock or unrelated picture.
 *
 * To add or replace an image:
 *   1. Put the file in public/assets/services/ (convention: omni-catalogue-<service id>.png,
 *      1600 x 1200, 4:3, matching the four existing catalogue cards).
 *   2. Add or edit the entry below. `alt` is required: describe the picture, not the service.
 *   3. If the file is not <convention>.png, or not 1600 x 1200, set `file`, `width`, `height`.
 *   4. Run npm run build. Cards crop to a 4:3 frame, so every card keeps the same proportions.
 * docs/ASSET-MANIFEST.md lists the files still required.
 * ---------------------------------------------------------------------------------------- */
export const serviceImageDir = 'assets/services'

type ServiceImageSpec = {
  alt: string
  /** Defaults to omni-catalogue-<service id>.png */
  file?: string
  /** Defaults to 1600 */
  width?: number
  /** Defaults to 1200 */
  height?: number
}

export const serviceImages: Partial<Record<ServiceId, ServiceImageSpec>> = {
  'kitchen-cleaning': { alt: 'Illustration of kitchen cabinets, a sink and a hob from the Omni catalogue card for kitchen deep cleaning' },
  'bathroom-cleaning': { alt: 'Illustration of a washbasin and shower from the Omni catalogue card for bathroom deep cleaning' },
  'window-cleaning': { alt: 'Illustration of a window from the Omni catalogue card for window cleaning' },
  'sofa-upholstery-cleaning': { alt: 'Illustration of a sofa from the Omni catalogue card for sofa and upholstery cleaning' },
  // Still required from the client (see docs/ASSET-MANIFEST.md): carpet-cleaning, house-deep-cleaning,
  // office-deep-cleaning, apartment-deep-cleaning, villa-deep-cleaning, new-building-deep-cleaning,
  // shopping-mall-deep-cleaning.
}

/** File name a service's image is expected to have (see the convention above). */
export const expectedImageFile = (id: ServiceId) => `omni-catalogue-${id}.png`

function imageFor(id: ServiceId): ImageAsset | null {
  const spec = serviceImages[id]
  if (!spec) return null
  return {
    src: `${serviceImageDir}/${spec.file ?? expectedImageFile(id)}`,
    width: spec.width ?? 1600,
    height: spec.height ?? 1200,
    alt: spec.alt,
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
