import { ArrowUpRight, Check } from 'lucide-react'
import { EnquiryLink } from '../components/ui/EnquiryLink'
import { Eyebrow } from '../components/ui/Eyebrow'
import { approachSteps } from '../data/approach'

export function ApproachSection() {
  return (
    <section className="approach" id="approach">
      <div className="approach-image" role="img" aria-label="Warm, minimal home interior with natural materials" />
      <div className="approach-copy">
        <Eyebrow light>THE WAY WE SEE IT</Eyebrow>
        <h2>Good care is<br />in the <em>details.</em></h2>
        <p className="approach-text">Every space has its own rhythm. The right conversation helps us understand yours, so we can talk through what needs attention and how to move forward.</p>
        <div className="approach-points">
          {approachSteps.map((step) => (
            <div key={step.title}>
              <span><Check size={15} /></span>
              <p><strong>{step.title}</strong><small>{step.detail}</small></p>
            </div>
          ))}
        </div>
        <EnquiryLink className="button button-lime">Start a conversation <ArrowUpRight size={17} /></EnquiryLink>
      </div>
    </section>
  )
}
