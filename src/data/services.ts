import type { LucideIcon } from 'lucide-react'
import { Bath, CookingPot, PanelsTopLeft, Sofa } from 'lucide-react'

/**
 * Service categories transcribed from the client's supplied website-reference
 * screenshots. Confirm exact inclusions and availability before launch.
 */
export type Service = {
  number: string
  icon: LucideIcon
  title: string
  description: string
  note: string
}

export const services: Service[] = [
  {
    number: '01',
    icon: Sofa,
    title: 'Sofa & Upholstery Cleaning',
    description: 'Deep cleaning for sofas and upholstery, with attention to dirt, stains and odours.',
    note: 'Soft furnishings',
  },
  {
    number: '02',
    icon: CookingPot,
    title: 'Kitchen Cleaning',
    description: 'Kitchen deep cleaning for areas such as chimneys, sinks, cabinets and countertops.',
    note: 'Kitchen spaces',
  },
  {
    number: '03',
    icon: Bath,
    title: 'Bathroom Cleaning',
    description: 'Bathroom cleaning focused on dirt, grime, mould and hard-water stains.',
    note: 'Bathroom spaces',
  },
  {
    number: '04',
    icon: PanelsTopLeft,
    title: 'Window Cleaning',
    description: 'Cleaning for windows and glass, with a focus on a clear, streak-free finish.',
    note: 'Windows & glass',
  },
]
