import { ArrowUpRight } from 'lucide-react'
import { EnquiryLink } from '../components/ui/EnquiryLink'
import { Eyebrow } from '../components/ui/Eyebrow'
import { services } from '../data/services'

export function ServicesSection() {
  return (
    <section className="services section-wrap" id="services">
      <div className="section-heading">
        <div>
          <Eyebrow>WHAT WE CAN HELP WITH</Eyebrow>
          <h2>Care for every<br /><em>kind of space.</em></h2>
        </div>
        <p className="section-aside">From the comfort of home to the rhythm of work, tell us what your space needs.</p>
      </div>
      <div className="service-grid">
        {services.map(({ number, icon: Icon, title, description, note }) => (
          <article className="service-card" key={number}>
            <div className="service-card-top">
              <span>{number}</span>
              <span className="service-icon"><Icon size={22} strokeWidth={1.5} /></span>
            </div>
            <div className="service-card-bottom">
              <p className="service-note">{note}</p>
              <h3>{title}</h3>
              <p>{description}</p>
              <EnquiryLink className="card-link">Enquire about this <ArrowUpRight size={16} /></EnquiryLink>
            </div>
          </article>
        ))}
      </div>
      <p className="content-note">Service availability and exact inclusions are confirmed directly with the Omni team.</p>
    </section>
  )
}
