/** Enquiry conversation steps. These describe communication, not operational guarantees. */
export type ApproachStep = {
  title: string
  detail: string
}

export const approachSteps: ApproachStep[] = [
  { title: 'Start with a conversation', detail: 'Tell us about your space and requirements.' },
  { title: 'Understand what matters', detail: 'Discuss the service and details you have in mind.' },
  { title: 'Plan the next step', detail: 'Connect with our team to discuss availability.' },
]
