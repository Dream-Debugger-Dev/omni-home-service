import type { LucideIcon } from 'lucide-react'
import { Bath, CookingPot, PanelsTopLeft, Sofa } from 'lucide-react'
import type { ImageAsset } from '../lib/assets'

/**
 * Service categories transcribed from the client's supplied website-reference
 * screenshots. Confirm exact inclusions and availability before launch.
 *
 * Images are Omni's designed catalogue illustrations (public/assets/services/),
 * not photographs of completed jobs or before/after results.
 */
export type Service = {
  number: string
  icon: LucideIcon
  title: string
  /** One-word label, as on the client's cover banner (Sofa, Kitchen, Bathroom, Windows). */
  short: string
  description: string
  note: string
  image: ImageAsset
}

const catalogueImage = (file: string, alt: string): ImageAsset => ({
  src: `assets/services/${file}`,
  width: 1600,
  height: 1200,
  alt,
})

export const services: Service[] = [
  {
    number: '01',
    icon: Sofa,
    title: 'Sofa & Upholstery Cleaning',
    short: 'Sofa',
    description: 'Deep cleaning for sofas and upholstery, with attention to dirt, stains and odours.',
    note: 'Soft furnishings',
    image: catalogueImage('omni-catalogue-sofa-upholstery-cleaning.png', 'Illustration of a sofa from the Omni catalogue card for sofa and upholstery cleaning'),
  },
  {
    number: '02',
    icon: CookingPot,
    title: 'Kitchen Cleaning',
    short: 'Kitchen',
    description: 'Kitchen deep cleaning for areas such as chimneys, sinks, cabinets and countertops.',
    note: 'Kitchen spaces',
    image: catalogueImage('omni-catalogue-kitchen-cleaning.png', 'Illustration of kitchen cabinets, a sink and a hob from the Omni catalogue card for kitchen deep cleaning'),
  },
  {
    number: '03',
    icon: Bath,
    title: 'Bathroom Cleaning',
    short: 'Bathroom',
    description: 'Bathroom cleaning focused on dirt, grime, mould and hard-water stains.',
    note: 'Bathroom spaces',
    image: catalogueImage('omni-catalogue-bathroom-cleaning.png', 'Illustration of a washbasin and shower from the Omni catalogue card for bathroom deep cleaning'),
  },
  {
    number: '04',
    icon: PanelsTopLeft,
    title: 'Window Cleaning',
    short: 'Windows',
    description: 'Cleaning for windows and glass, with a focus on a clear, streak-free finish.',
    note: 'Windows & glass',
    image: catalogueImage('omni-catalogue-window-cleaning.png', 'Illustration of a window from the Omni catalogue card for window cleaning'),
  },
]
