import type { LucideIcon } from 'lucide-react'
import { CalendarCheck, ClipboardList, MessageCircle } from 'lucide-react'

/** Enquiry steps. These describe how to get in touch, not operational guarantees or response times. */
export type ProcessStep = {
  icon: LucideIcon
  title: string
  detail: string
}

export const processSteps: ProcessStep[] = [
  { icon: MessageCircle, title: 'Start with a conversation', detail: 'Tell us about your space and requirements.' },
  { icon: ClipboardList, title: 'Understand what matters', detail: 'Discuss the service and details you have in mind.' },
  { icon: CalendarCheck, title: 'Plan the next step', detail: 'Connect with our team to discuss availability.' },
]
