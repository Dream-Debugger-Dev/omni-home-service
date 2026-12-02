import { Mail, MessageCircle, Phone } from 'lucide-react'
import { BrandImage } from '../components/ui/BrandImage'
import { EnquiryLink } from '../components/ui/EnquiryLink'
import { Eyebrow } from '../components/ui/Eyebrow'
import { brand } from '../config/brand'
import { business } from '../config/business'
import { sectionIds } from '../data/navigation'
import { phoneDisplay, phoneHref, whatsappGreeting, whatsappHref } from '../lib/contact'

export function ContactSection() {
  return (
    <section className="contact-cta section-wrap" id={sectionIds.contact}>
      <span className="contact-ring ring-one" aria-hidden="true" />
      <span className="contact-ring ring-two" aria-hidden="true" />
      <BrandImage asset={brand.watermark} className="contact-watermark" decorative />
      <div className="contact-copy">
        <Eyebrow light>BOOK YOUR CLEANING TODAY</Eyebrow>
        <h2>Ready for a<br /><em>cleaner</em> home?</h2>
        <p className="contact-description">Call us, message us on WhatsApp or send an email. Tell us what you need cleaned and we’ll help you with the next step.</p>
        <div className="contact-actions">
          <a className="button button-red" href={phoneHref}><Phone size={18} /> Call {phoneDisplay}</a>
          <EnquiryLink className="button button-outline-light"><Mail size={18} /> Email us</EnquiryLink>
        </div>
      </div>
      <a className="wa-card" href={whatsappHref(whatsappGreeting)} target="_blank" rel="noopener noreferrer">
        <BrandImage asset={brand.whatsappProfile} className="wa-avatar" decorative />
        <span className="wa-text">
          <strong>{business.name}</strong>
          <small>Chat on WhatsApp</small>
          <small>{phoneDisplay}</small>
        </span>
        <span className="wa-go" aria-hidden="true"><MessageCircle size={24} /></span>
      </a>
    </section>
  )
}
