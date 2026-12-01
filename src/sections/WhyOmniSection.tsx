import { ArrowUpRight } from 'lucide-react'
import { BrandImage } from '../components/ui/BrandImage'
import { Eyebrow } from '../components/ui/Eyebrow'
import { brand } from '../config/brand'
import { sectionIds } from '../data/navigation'
import { processSteps } from '../data/process'
import { whatsappGreeting, whatsappHref } from '../lib/contact'

/** "Why Omni": how an enquiry works, as three numbered steps. No guarantees or response times. */
export function WhyOmniSection() {
  return (
    <section className="why-omni" id={sectionIds.whyOmni} aria-labelledby="why-omni-heading">
      <BrandImage asset={brand.watermark} className="why-watermark" decorative />
      <div className="section-wrap why-grid">
        <div className="why-copy">
          <Eyebrow light>WHY OMNI</Eyebrow>
          <h2 id="why-omni-heading">Good care is<br />in the <em>details.</em></h2>
          <p className="why-text">Every space has its own rhythm. The right conversation helps us understand yours, so we can talk through what needs attention and how to move forward.</p>
          <a className="button button-red" href={whatsappHref(whatsappGreeting)} target="_blank" rel="noopener noreferrer">
            Start a conversation <ArrowUpRight size={18} />
          </a>
        </div>
        <ol className="process-list">
          {processSteps.map(({ icon: Icon, title, detail }, index) => (
            <li className="process-step" key={title}>
              <span className="process-number" aria-hidden="true">0{index + 1}</span>
              <div className="process-body">
                <p className="process-title">{title}</p>
                <p className="process-detail">{detail}</p>
              </div>
              <span className="process-icon" aria-hidden="true"><Icon size={24} strokeWidth={1.7} /></span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
