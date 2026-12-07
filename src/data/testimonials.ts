/**
 * Customer testimonials. EMPTY ON PURPOSE: the client has not supplied any genuine, approved
 * testimonials, so the Testimonials section renders nothing (see src/sections/TestimonialsSection.tsx).
 *
 * Add an entry only when a real customer has agreed to it in writing. Never invent a name, a quote
 * or a rating, and never paste review text from Google or anywhere else without the reviewer's
 * permission. The Google rating on the page is a separate, dated snapshot (src/data/googleRating.ts).
 */
export type Testimonial = {
  /** What the customer said, word for word. */
  quote: string
  /** The name the customer agreed to show (a first name or initials is fine). */
  name: string
  /** Optional: the service and month, for example "Sofa cleaning, November 2026". */
  detail?: string
}

export const testimonials: Testimonial[] = []
