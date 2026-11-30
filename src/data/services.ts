import type { LucideIcon } from 'lucide-react'
import { Building2, Home, Wrench } from 'lucide-react'

/**
 * Broad enquiry pathways, not a confirmed service catalogue.
 * Confirm exact services and inclusions with the client before launch.
 */
export type Service = {
  number: string
  icon: LucideIcon
  title: string
  description: string
  note: string
}

export const services: Service[] = [
  { number: '01', icon: Home, title: 'Home cleaning', description: 'A considered clean for the spaces you live in, unwind in and make your own.', note: 'For everyday living' },
  { number: '02', icon: Building2, title: 'Workplace cleaning', description: 'Thoughtful care for workspaces where people meet, focus and get things done.', note: 'For work and business' },
  { number: '03', icon: Wrench, title: 'Home maintenance', description: 'Practical help in keeping your space feeling cared for and ready for what’s next.', note: 'For the details that matter' },
]
