import { BrandImage } from '../components/ui/BrandImage'
import { Eyebrow } from '../components/ui/Eyebrow'
import { GoogleRatingBadge } from '../components/ui/GoogleRatingBadge'
import { brand } from '../config/brand'
import { business } from '../config/business'
import { sectionIds } from '../data/navigation'
import { trustPoints } from '../data/trust'

/** Dark band under the hero: the client's three value statements and the Google rating snapshot. */
export function TrustSection() {
  return (
    <section className="trust-band" id={sectionIds.trust} aria-labelledby="trust-heading">
      <BrandImage asset={brand.watermark} className="trust-watermark" decorative />
      <div className="section-wrap trust-inner">
        <Eyebrow light>WHAT WE STAND FOR</Eyebrow>
        <h2 id="trust-heading" className="visually-hidden">What {business.name} stands for</h2>
        <div className="trust-grid">
          <GoogleRatingBadge variant="card" />
          <ul className="trust-points">
            {trustPoints.map(({ icon: Icon, title }) => (
              <li className="trust-point" key={title}>
                <span className="trust-icon" aria-hidden="true"><Icon size={26} strokeWidth={1.7} /></span>
                <p>{title}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
