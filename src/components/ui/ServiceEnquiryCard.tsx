import { Phone } from 'lucide-react'
import { phoneHref, whatsappGreeting, whatsappHref } from '../../lib/contact'
import { Sparkle } from './Sparkle'
import { WhatsAppIcon } from './WhatsAppIcon'

/**
 * Last tile in the service grid. It gives visitors who do not see their service a way to ask,
 * and it completes the final row (11 services + this tile = 12, which divides evenly into
 * 4, 3, 2 and 1 columns). Not a service, so it is not a heading.
 */
export function ServiceEnquiryCard() {
  return (
    <div className="service-card service-enquiry">
      <Sparkle className="service-enquiry-spark" />
      <p className="service-enquiry-title">Not sure which service?</p>
      <p className="service-enquiry-text">Tell us what you need cleaned and we’ll help you with the next step.</p>
      <div className="service-enquiry-actions">
        <a className="button button-red" href={phoneHref}><Phone size={18} /> Call us</a>
        <a className="button button-whatsapp" href={whatsappHref(whatsappGreeting)} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon size={20} /> WhatsApp
        </a>
      </div>
    </div>
  )
}
