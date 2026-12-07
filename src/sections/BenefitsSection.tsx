import { Eyebrow } from '../components/ui/Eyebrow'
import { business } from '../config/business'
import { benefits } from '../data/benefits'
import { sectionIds } from '../data/navigation'

/** Four benefits in a row (two columns on tablets, one on phones), from src/data/benefits.ts. */
export function BenefitsSection() {
  return (
    <section className="benefits section-wrap" id={sectionIds.benefits} aria-labelledby="benefits-heading">
      <Eyebrow>WHY CHOOSE OMNI</Eyebrow>
      <h2 id="benefits-heading" className="visually-hidden">Why choose {business.name}</h2>
      <ul className="benefit-grid">
        {benefits.map(({ icon: Icon, title, text }, index) => (
          <li className="benefit-card" key={title}>
            <span className="benefit-number" aria-hidden="true">0{index + 1}</span>
            <span className="benefit-icon" aria-hidden="true"><Icon size={26} strokeWidth={1.8} /></span>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
