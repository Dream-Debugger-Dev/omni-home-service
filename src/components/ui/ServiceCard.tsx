import { Phone } from 'lucide-react'
import { business } from '../../config/business'
import { serviceAnchor } from '../../data/navigation'
import type { Service } from '../../data/services'
import { phoneHref, whatsappHref, whatsappServiceMessage } from '../../lib/contact'
import { ServiceVisual } from './ServiceVisual'
import { WhatsAppIcon } from './WhatsAppIcon'

type ServiceCardProps = {
  service: Service
  /** Position in the list, shown on the card ("01"). */
  number: string
}

/**
 * One service in the grid: picture, category tag, title, description and two icon buttons,
 * WhatsApp (the message names the service) and Phone. The buttons have no visible text, so each
 * carries an accessible name that says what it does and which service it is for.
 */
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
        <div className="card-actions">
          <a
            className="card-action card-action-whatsapp"
            href={whatsappHref(whatsappServiceMessage(title))}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Enquire about ${title} on WhatsApp`}
            title="WhatsApp"
          >
            <WhatsAppIcon size={24} />
          </a>
          <a className="card-action card-action-call" href={phoneHref} aria-label={`Call ${business.name} about ${title}`} title="Call">
            <Phone size={20} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  )
}
