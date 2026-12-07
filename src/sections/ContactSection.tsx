import { Mail, MapPin, Phone, Star } from 'lucide-react'
import { BrandImage } from '../components/ui/BrandImage'
import { EnquiryForm } from '../components/ui/EnquiryForm'
import { Eyebrow } from '../components/ui/Eyebrow'
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon'
import { brand } from '../config/brand'
import { business } from '../config/business'
import { googleRating } from '../data/googleRating'
import { sectionIds } from '../data/navigation'
import { emailHref, phoneDisplay, phoneHref, whatsappGreeting, whatsappHref } from '../lib/contact'

/**
 * Enquiry form on the left, the business contact card on the right (details from src/config/business.ts
 * and src/lib/contact.ts only). Opening hours are not published: the client has not confirmed them.
 */
export function ContactSection() {
  return (
    <section className="contact section-wrap" id={sectionIds.contact} aria-labelledby="contact-heading">
      <div className="contact-grid">
        <div className="contact-form-card">
          <Eyebrow>GET IN TOUCH</Eyebrow>
          <h2 id="contact-heading">Send us your <em>enquiry.</em></h2>
          <p className="contact-intro">
            Tell us what needs cleaning and where, and we’ll help you with the next step.
            Please include your location so we can confirm availability.
          </p>
          <EnquiryForm variant="full" />
        </div>

        <aside className="contact-card" aria-label={`${business.name} contact details`}>
          <BrandImage asset={brand.watermark} className="contact-watermark" decorative />
          <div className="contact-card-head">
            <BrandImage asset={brand.whatsappProfile} className="wa-avatar" decorative />
            <div>
              <p className="contact-card-name">{business.name}</p>
              <p className="contact-card-sub">{business.city}, {business.region}</p>
            </div>
          </div>
          <ul className="contact-list">
            <li>
              <a className="contact-row" href={phoneHref}>
                <span className="contact-row-icon" aria-hidden="true"><Phone size={20} /></span>
                <span className="contact-row-text"><small>Call</small><strong>{phoneDisplay}</strong></span>
              </a>
            </li>
            <li>
              <a className="contact-row" href={whatsappHref(whatsappGreeting)} target="_blank" rel="noopener noreferrer">
                <span className="contact-row-icon contact-row-whatsapp" aria-hidden="true"><WhatsAppIcon size={22} /></span>
                <span className="contact-row-text"><small>WhatsApp</small><strong>Chat with us</strong></span>
              </a>
            </li>
            <li>
              <a className="contact-row" href={emailHref}>
                <span className="contact-row-icon" aria-hidden="true"><Mail size={20} /></span>
                <span className="contact-row-text"><small>Email</small><strong>{business.email}</strong></span>
              </a>
            </li>
            <li>
              <a className="contact-row" href={googleRating.profileUrl} target="_blank" rel="noopener noreferrer">
                <span className="contact-row-icon" aria-hidden="true"><Star size={20} /></span>
                <span className="contact-row-text"><small>Google</small><strong>Find us on Google</strong></span>
              </a>
            </li>
            <li>
              <span className="contact-row contact-row-static">
                <span className="contact-row-icon" aria-hidden="true"><MapPin size={20} /></span>
                <span className="contact-row-text"><small>Based in</small><strong>{business.city}, {business.region}</strong></span>
              </span>
            </li>
          </ul>
          <p className="contact-note">Please confirm availability for your location when you enquire.</p>
        </aside>
      </div>
    </section>
  )
}
