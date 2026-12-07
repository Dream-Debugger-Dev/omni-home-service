import { ArrowUpRight } from 'lucide-react'
import { BrandImage } from '../components/ui/BrandImage'
import { EnquiryLink } from '../components/ui/EnquiryLink'
import { Eyebrow } from '../components/ui/Eyebrow'
import { brand } from '../config/brand'
import { business } from '../config/business'
import { imageDisclosure } from '../config/visuals'
import { sectionIds } from '../data/navigation'
import { areaSummary, propertySummary, services, type ServiceId } from '../data/services'
import { trustPoints } from '../data/trust'

/**
 * Four service pictures shown as a collage: two property types and two kinds of area, so the
 * range is visible at a glance. Change the choice here; each must exist in src/data/services.ts.
 */
const collageIds: ServiceId[] = ['house-deep-cleaning', 'office-deep-cleaning', 'kitchen-cleaning', 'sofa-upholstery-cleaning']

/** How wide a collage picture is shown, in step with styles/sections/about.css. */
const collageSizes = '(max-width: 859px) 44vw, 290px'

const collage = collageIds.flatMap((id) => {
  const service = services.find((item) => item.id === id)
  return service?.image ? [{ id, image: { ...service.image, sizes: collageSizes } }] : []
})

/**
 * Text and the client's value statements on the left, a 2 x 2 collage on the right, as in the
 * reference layout. The round tag in the centre of the collage is the Omni mark, where the
 * reference puts an "years of experience" badge: no experience figure is shown, because the
 * client has not supplied one. The pictures are the AI-generated illustrations, and the note
 * under them says so.
 */
export function AboutSection() {
  return (
    <section className="about" id={sectionIds.about} aria-labelledby="about-heading">
      <div className="section-wrap about-grid">
        <div className="about-content">
          <Eyebrow>ABOUT OMNI</Eyebrow>
          <h2 id="about-heading">Deep cleaning<br />in <em>{business.city}.</em></h2>
          <p>{business.name} is a deep cleaning service based in {business.city}. We clean {propertySummary}, along with {areaSummary} cleaning.</p>
          <p>Tell us what you need cleaned by call, WhatsApp or email, and we’ll help you with the next step.</p>
          <ul className="about-points">
            {trustPoints.map(({ icon: Icon, title }) => (
              <li key={title}>
                <span className="about-point-icon" aria-hidden="true"><Icon size={20} strokeWidth={1.8} /></span>
                {title}
              </li>
            ))}
          </ul>
          <EnquiryLink className="underlined-link">Ask us a question <ArrowUpRight size={16} /></EnquiryLink>
        </div>

        <div className="about-collage">
          <div className="collage-frame">
            <ul className="collage-grid">
              {collage.map(({ id, image }) => (
                <li key={id}><BrandImage asset={image} decorative /></li>
              ))}
            </ul>
            <span className="collage-mark" aria-hidden="true"><BrandImage asset={brand.brandMarkRed} decorative /></span>
          </div>
          <p className="collage-note">{imageDisclosure.note}</p>
        </div>
      </div>
    </section>
  )
}
