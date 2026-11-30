import { business } from '../config/business'

/** Subject line for every email enquiry started from the site. */
export const enquirySubject = `Enquiry for ${business.name}`

export const phoneHref = `tel:${business.phone}`
export const emailHref = `mailto:${business.email}`
export const enquiryEmailHref = `${emailHref}?subject=${encodeURIComponent(enquirySubject)}`
