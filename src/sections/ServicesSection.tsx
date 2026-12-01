import { ArrowUpRight } from 'lucide-react'
import { BrandImage } from '../components/ui/BrandImage'
import { Eyebrow } from '../components/ui/Eyebrow'
import { brand } from '../config/brand'
import { sectionIds } from '../data/navigation'
import { services } from '../data/services'
import { whatsappHref, whatsappServiceMessage } from '../lib/contact'

export function ServicesSection() {
  return (
    <section className="services section-wrap" id={sectionIds.services}>
      <BrandImage asset={brand.watermark} className="services-watermark" decorative />
      <div className="section-heading">
        <div>
          <Eyebrow>WHAT WE CLEAN</Eyebrow>
          <h2>Our cleaning<br /><em>services.</em></h2>
        </div>
        <p className="section-aside">Sofa, kitchen, bathroom and windows. Tell us what your home needs and we’ll take it from there.</p>
      </div>
      <div className="service-grid">
        {services.map(({ number, icon: Icon, title, description, note, image }) => (
          <article className="service-card" key={number}>
            <div className="service-media">
              <div className="service-frame">
                <BrandImage asset={image} />
              </div>
              <span className="service-icon" aria-hidden="true"><Icon size={22} strokeWidth={1.8} /></span>
            </div>
            <div className="service-body">
              <p className="service-note"><span>{number}</span> {note}</p>
              <h3>{title}</h3>
              <p className="service-description">{description}</p>
              <a className="card-link" href={whatsappHref(whatsappServiceMessage(title))} target="_blank" rel="noopener noreferrer">
                Enquire on WhatsApp <ArrowUpRight size={16} />
              </a>
            </div>
          </article>
        ))}
      </div>
      <p className="content-note">Service images are illustrations from the Omni catalogue, not photos of completed jobs. Availability and exact inclusions are confirmed directly with the Omni team.</p>
    </section>
  )
}
