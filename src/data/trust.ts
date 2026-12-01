import type { LucideIcon } from 'lucide-react'
import { HeartHandshake, Sparkles, Users } from 'lucide-react'

/**
 * Value statements supplied by the client (30 Nov 2026). Use the wording exactly.
 * They are the business's own statements: do not add proof claims such as years of
 * experience, counts, certifications or guarantees next to them.
 */
export type TrustPoint = {
  icon: LucideIcon
  title: string
}

export const trustPoints: TrustPoint[] = [
  { icon: Users, title: 'Skilled & Experienced Cleaning Experts' },
  { icon: Sparkles, title: 'Exceptional Quality & Precision' },
  { icon: HeartHandshake, title: 'Customer-Focused Service' },
]
