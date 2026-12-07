import { Mail, MapPin, Phone, Sparkles } from 'lucide-react'
import { brand } from '../../config/brand'
import { business } from '../../config/business'
import { footerNav, sectionIds, serviceAnchor } from '../../data/navigation'
import { googleRating } from '../../data/googleRating'
import { propertySummary, serviceHeadline, services } from '../../data/services'
import { emailHref, phoneDisplay, phoneHref, whatsappGreeting, whatsappHref } from '../../lib/contact'
import { BrandImage } from '../ui/BrandImage'
import { WhatsAppIcon } from '../ui/WhatsAppIcon'

/** Logo and description, Quick links, all services (each links to its card), contact details, copyright. */
export function SiteFooter() {
  return (
    <footer className="site-footer" id="footer">
      <div className="section-wrap footer-main">
        <div className="footer-brand">
          <a className="site-logo site-logo-footer" href={`#${sectionIds.top}`} aria-label={`${business.name}, back to top`}>
            <BrandImage asset={brand.logoOnDark} />
          </a>
          <p>{business.name} is a deep cleaning service based in {business.city}, for {propertySummary}.</p>
          <p className="footer-tagline"><Sparkles size={18} aria-hidden="true" /> A clean home, a healthy home.</p>
        </div>
        <nav className="footer-column" aria-labelledby="footer-quick-links">
          <h2 className="footer-label" id="footer-quick-links">QUICK LINKS</h2>
          {footerNav.map((item) => (
            <a key={item.href} href={item.href}>{item.label}</a>
          ))}
        </nav>
        <nav className="footer-column footer-services" aria-labelledby="footer-services">
          <h2 className="footer-label" id="footer-services">SERVICES</h2>
          <div className="footer-services-list">
            {services.map((service) => (
              <a key={service.id} href={`#${serviceAnchor(service.id)}`}>{service.title}</a>
            ))}
          </div>
        </nav>
        <div className="footer-column footer-contact">
          <h2 className="footer-label">CONTACT</h2>
          <a href={phoneHref}><Phone size={15} aria-hidden="true" /> {phoneDisplay}</a>
          <a href={whatsappHref(whatsappGreeting)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={16} /> WhatsApp</a>
          <a href={emailHref}><Mail size={15} aria-hidden="true" /> {business.email}</a>
          <a href={googleRating.profileUrl} target="_blank" rel="noopener noreferrer"><MapPin size={15} aria-hidden="true" /> Find us on Google</a>
          <span><MapPin size={15} aria-hidden="true" /> {business.city}, {business.region}</span>
        </div>
      </div>
      <div className="section-wrap footer-bottom">
        {/* The year is rendered at build time; a visitor's clock may differ, so don't flag the mismatch. */}
        <span suppressHydrationWarning>© {new Date().getFullYear()} {business.name}</span>
        <span>{serviceHeadline}</span>
        <a href={`#${sectionIds.top}`}>BACK TO TOP ↑</a>
      </div>
    </footer>
  )
}
