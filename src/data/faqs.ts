export type Faq = {
  question: string
  answer: string
}

/*
 * The "Can I request a quote?" entry was removed on 2 Dec 2026 until the client confirms its
 * quotation policy, because the answer "Yes" promised something unconfirmed. The original text is
 * kept in docs/product/CLIENT_CONTENT_CHECKLIST.md so it can be restored or reworded.
 * The FAQ section and the FAQPage structured data both read this list, so they stay in step.
 */
export const faqs: Faq[] = [
  { question: 'How do I enquire about a service?', answer: 'Call the Omni Home Service team or send an email. Share a little about your space and what you need, and the team can guide you on the next step.' },
  { question: 'Which areas do you serve?', answer: 'Omni Home Service is based in Hyderabad. Please contact the team to confirm availability for your specific location.' },
]
