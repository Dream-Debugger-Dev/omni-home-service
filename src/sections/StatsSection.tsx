import { Mail, MapPin, Phone } from 'lucide-react'
import { GoogleRatingBadge } from '../components/ui/GoogleRatingBadge'
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon'
import { business } from '../config/business'
import { sectionIds } from '../data/navigation'
import { services } from '../data/services'
import { emailHref, phoneHref, whatsappGreeting, whatsappHref } from '../lib/contact'

/**
 * A dark band of facts, in the place the reference site shows its statistics. Only confirmed facts
 * appear here: the dated Google rating snapshot (src/data/googleRating.ts), the number of approved
 * services (src/data/services.ts), where Omni is based and how to reach it (src/config/business.ts).
 * Do not add counts of clients, jobs or years, or a satisfaction rate, unless the client supplies
 * a figure and evidence for it.
 */
export function StatsSection() {
  return (
    <section className="stats" id={sectionIds.stats} aria-labelledby="stats-heading">
      <div className="section-wrap">
        <h2 className="visually-hidden" id="stats-heading">{business.name} at a glance</h2>
        <ul className="stats-grid">
          <li className="stat-item stat-item-rating">
            <GoogleRatingBadge />
          </li>
          <li className="stat-item">
            <p className="stat-value">{services.length}</p>
            <p className="stat-title">Cleaning services</p>
            <p className="stat-caption">From single rooms to whole properties.</p>
          </li>
          <li className="stat-item">
            <span className="stat-badge" aria-hidden="true"><MapPin size={26} strokeWidth={1.8} /></span>
            <p className="stat-title">Based in {business.city}</p>
            <p className="stat-caption">Tell us where you are and we’ll confirm availability.</p>
          </li>
          <li className="stat-item">
            <span className="stat-actions">
              <a className="stat-action stat-action-call" href={phoneHref} aria-label={`Call ${business.name}`} title="Call">
                <Phone size={22} aria-hidden="true" />
              </a>
              <a
                className="stat-action stat-action-whatsapp"
                href={whatsappHref(whatsappGreeting)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Chat with ${business.name} on WhatsApp`}
                title="WhatsApp"
              >
                <WhatsAppIcon size={26} />
              </a>
              <a className="stat-action stat-action-mail" href={emailHref} aria-label={`Email ${business.name}`} title="Email">
                <Mail size={22} aria-hidden="true" />
              </a>
            </span>
            <p className="stat-title">Call, WhatsApp or email</p>
            <p className="stat-caption">Tell us what you need cleaned.</p>
          </li>
        </ul>
      </div>
    </section>
  )
}
