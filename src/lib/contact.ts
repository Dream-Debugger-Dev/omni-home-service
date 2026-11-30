import { business } from '../config/business'

/** Subject line for every email enquiry started from the site. */
export const enquirySubject = `Enquiry for ${business.name}`

/** The business number in international form (+91, without the leading 0). */
export const phoneE164 = `+91${business.phone.replace(/\D/g, '').replace(/^0/, '')}`

export const phoneHref = `tel:${business.phone}`
export const emailHref = `mailto:${business.email}`
export const enquiryEmailHref = `${emailHref}?subject=${encodeURIComponent(enquirySubject)}`
