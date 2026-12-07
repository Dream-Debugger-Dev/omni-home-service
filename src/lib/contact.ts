import { business } from '../config/business'

/** Subject line for every email enquiry started from the site. */
export const enquirySubject = `Enquiry for ${business.name}`

/** National number without the leading 0 (07842306364 -> 7842306364). */
const nationalNumber = business.phone.replace(/\D/g, '').replace(/^0/, '')

/** The business number in international form, e.g. +917842306364. */
export const phoneE164 = `+91${nationalNumber}`

/** The number as people read it, e.g. +91 78423 06364. */
export const phoneDisplay = `+91 ${nationalNumber.slice(0, 5)} ${nationalNumber.slice(5)}`

/** International form works from any country and any dialler. */
export const phoneHref = `tel:${phoneE164}`
export const emailHref = `mailto:${business.email}`
export const enquiryEmailHref = `${emailHref}?subject=${encodeURIComponent(enquirySubject)}`

/** WhatsApp chat with the business number, optionally with the first message filled in. */
export function whatsappHref(message?: string): string {
  const base = `https://wa.me/${phoneE164.slice(1)}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

/** An email to the business with the subject and body filled in (the visitor presses Send in their email app). */
export function enquiryMailtoHref(body: string): string {
  return `${emailHref}?subject=${encodeURIComponent(enquirySubject)}&body=${encodeURIComponent(body)}`
}

/** Opening message for a general WhatsApp enquiry. */
export const whatsappGreeting = `Hi ${business.name}, I'd like to enquire about your deep cleaning services.`

/** Opening message when the visitor taps a specific service. */
export const whatsappServiceMessage = (service: string) =>
  `Hi ${business.name}, I'd like to enquire about ${service}.`
