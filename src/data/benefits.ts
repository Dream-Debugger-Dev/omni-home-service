import type { LucideIcon } from 'lucide-react'
import { Building2, LayoutGrid, MapPin, PhoneCall } from 'lucide-react'
import { business } from '../config/business'
import { areaSummary, propertySummary, services } from './services'

/**
 * The four items of the "Why choose Omni" row. Each states only a fact the client has confirmed
 * (the approved service list, the property types, the contact methods, the Hyderabad base) and is
 * built from the data files, so it changes with them. Do not add claims about equipment, products,
 * training, speed, guarantees, prices, years of experience or results without client confirmation.
 */
export type Benefit = {
  icon: LucideIcon
  title: string
  text: string
}

const sentence = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)

export const benefits: Benefit[] = [
  { icon: LayoutGrid, title: `${services.length} cleaning services`, text: `${sentence(areaSummary)} cleaning.` },
  { icon: Building2, title: 'Homes, offices and more', text: `Deep cleaning for ${propertySummary}.` },
  { icon: PhoneCall, title: 'Easy to reach', text: 'Call, WhatsApp or email the Omni team directly.' },
  { icon: MapPin, title: `Based in ${business.city}`, text: 'Tell us where you are and we’ll confirm availability.' },
]
