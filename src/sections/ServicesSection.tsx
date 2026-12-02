import { BrandImage } from '../components/ui/BrandImage'
import { Eyebrow } from '../components/ui/Eyebrow'
import { ServiceCard } from '../components/ui/ServiceCard'
import { ServiceEnquiryCard } from '../components/ui/ServiceEnquiryCard'
import { brand } from '../config/brand'
import { sectionIds } from '../data/navigation'
import { services } from '../data/services'

/** All client-approved services, in the client's order, from src/data/services.ts. */
export function ServicesSection() {
  return (
    <section className="services section-wrap" id={sectionIds.services}>
      <BrandImage asset={brand.watermark} className="services-watermark" decorative />
      <div className="section-heading">
        <div>
          <Eyebrow>WHAT WE CLEAN</Eyebrow>
          <h2>Our cleaning<br /><em>services.</em></h2>
        </div>
        <p className="section-aside">Tell us what needs cleaning and we’ll take it from there.</p>
      </div>
      <div className="service-grid">
        {services.map((service, index) => (
          <ServiceCard key={service.id} service={service} number={String(index + 1).padStart(2, '0')} />
        ))}
        <ServiceEnquiryCard />
      </div>
      <p className="content-note">Service images are illustrations from the Omni catalogue, not photos of completed jobs. Availability and exact inclusions are confirmed directly with the Omni team.</p>
    </section>
  )
}
