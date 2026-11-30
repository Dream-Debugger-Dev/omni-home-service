import { ArrowUpRight, Check } from 'lucide-react'
import { BrandImage } from '../components/ui/BrandImage'
import { Eyebrow } from '../components/ui/Eyebrow'
import { brand } from '../config/brand'
import { approachSteps } from '../data/approach'
import { whatsappGreeting, whatsappHref } from '../lib/contact'

export function ApproachSection() {
  return (
    <section className="approach" id="approach">
      <div className="approach-visual">
        <BrandImage asset={brand.watermark} className="approach-watermark" decorative />
        <BrandImage asset={brand.businessCard} className="approach-card" />
      </div>
      <div className="approach-copy">
        <Eyebrow light>THE WAY WE SEE IT</Eyebrow>
        <h2>Good care is<br />in the <em>details.</em></h2>
        <p className="approach-text">Every space has its own rhythm. The right conversation helps us understand yours, so we can talk through what needs attention and how to move forward.</p>
        <ol className="approach-points">
          {approachSteps.map((step) => (
            <li key={step.title}>
              <span aria-hidden="true"><Check size={16} /></span>
              <p><strong>{step.title}</strong><small>{step.detail}</small></p>
            </li>
          ))}
        </ol>
        <a className="button button-red" href={whatsappHref(whatsappGreeting)} target="_blank" rel="noopener noreferrer">
          Start a conversation <ArrowUpRight size={18} />
        </a>
      </div>
    </section>
  )
}
