import { ArrowUpRight } from 'lucide-react'
import { serviceAnchor } from '../../data/navigation'
import type { Service } from '../../data/services'
import { whatsappHref, whatsappServiceMessage } from '../../lib/contact'
import { ServiceVisual } from './ServiceVisual'

type ServiceCardProps = {
  service: Service
  /** Position in the list, shown on the card ("01"). */
  number: string
}

/** One service in the grid: picture, category tag, title, description and a WhatsApp enquiry link. */
export function ServiceCard({ service, number }: ServiceCardProps) {
  const { id, icon: Icon, title, note, description } = service
  return (
    <article className="service-card" id={serviceAnchor(id)} data-service={id}>
      <div className="service-media">
        <div className="service-frame">
          <ServiceVisual service={service} />
        </div>
        <span className="service-icon" aria-hidden="true"><Icon size={22} strokeWidth={1.8} /></span>
      </div>
      <div className="service-body">
        <div className="service-head">
          <p className="service-note"><span>{number}</span> {note}</p>
          <h3>{title}</h3>
        </div>
        <p className="service-description">{description}</p>
        {/* The hidden words tell screen-reader users which service the link is for; the visible label stays first.
            No space before the arrow: in this flex link it would become an empty item and double the gap. */}
        <a className="card-link" href={whatsappHref(whatsappServiceMessage(title))} target="_blank" rel="noopener noreferrer">
          Enquire on WhatsApp<span className="visually-hidden"> about {title}</span><ArrowUpRight size={16} />
        </a>
      </div>
    </article>
  )
}
