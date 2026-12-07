import { business } from '../config/business'

/**
 * The enquiry form has no server behind it (v1 is static: no backend, database or form service).
 * It only builds a message from what the visitor typed and hands it to WhatsApp or the visitor's
 * email app, where the visitor presses Send. Nothing here sends, stores or logs anything, and the
 * wording on the page must never claim a message has been sent or received.
 */
export type EnquiryValues = {
  name: string
  phone: string
  /** A service title from src/data/services.ts, or an empty string for "Not sure yet". */
  service: string
  message: string
}

export type EnquiryErrors = Partial<Record<'name' | 'phone', string>>

/** Field limits, also used as maxLength on the inputs. */
export const enquiryLimits = { name: 80, phone: 24, message: 600 } as const

const squash = (text: string) => text.replace(/\s+/g, ' ').trim()

/** Name and phone are required; the phone number must look like one (7 to 15 digits, spaces and + allowed). */
export function validateEnquiry(values: EnquiryValues): EnquiryErrors {
  const errors: EnquiryErrors = {}
  if (squash(values.name).length < 2) errors.name = 'Please enter your name.'
  const phone = values.phone.trim()
  const digits = phone.replace(/\D/g, '')
  if (!/^\+?[\d\s()-]+$/.test(phone) || digits.length < 7 || digits.length > 15) {
    errors.phone = 'Please enter a phone number with 7 to 15 digits.'
  }
  return errors
}

/** The message that is put into WhatsApp or the email. Plain text; the caller URL-encodes it. */
export function buildEnquiryMessage(values: EnquiryValues): string {
  const service = squash(values.service)
  const lines = [
    `Hi ${business.name}, I'd like to enquire about ${service || 'your cleaning services'}.`,
    `Name: ${squash(values.name)}`,
    `Phone: ${values.phone.trim()}`,
  ]
  const message = values.message.replace(/\r\n/g, '\n').trim()
  if (message) lines.push(`Message: ${message}`)
  return lines.join('\n')
}

/**
 * Opens a link the way a click would (so popup blockers allow it), in a new tab when asked.
 * Called only from a click or submit handler, in the browser.
 */
export function openLink(href: string, newTab: boolean): void {
  const link = document.createElement('a')
  link.href = href
  if (newTab) {
    link.target = '_blank'
    link.rel = 'noopener noreferrer'
  }
  document.body.appendChild(link)
  link.click()
  link.remove()
}
