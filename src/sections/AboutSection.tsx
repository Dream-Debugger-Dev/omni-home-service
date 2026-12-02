import { ArrowUpRight } from 'lucide-react'
import { BrandImage } from '../components/ui/BrandImage'
import { EnquiryLink } from '../components/ui/EnquiryLink'
import { Eyebrow } from '../components/ui/Eyebrow'
import { brand } from '../config/brand'
import { business } from '../config/business'
import { sectionIds } from '../data/navigation'
import { areaSummary, propertySummary } from '../data/services'

export function AboutSection() {
  return (
    <section className="about section-wrap" id={sectionIds.about}>
      <div className="about-label">
        <Eyebrow>ABOUT OMNI</Eyebrow>
        <div className="about-logo-card">
          <BrandImage asset={brand.primaryLogo} className="about-logo" />
        </div>
      </div>
      <div className="about-content">
        <h2>Deep cleaning<br />in <em>{business.city}.</em></h2>
        <p>{business.name} is a deep cleaning service based in {business.city}. We clean {propertySummary}, along with {areaSummary} cleaning.</p>
        <p>Tell us what you need cleaned by call, WhatsApp or email, and we’ll help you with the next step.</p>
        <EnquiryLink className="underlined-link">Ask us a question <ArrowUpRight size={16} /></EnquiryLink>
      </div>
    </section>
  )
}
