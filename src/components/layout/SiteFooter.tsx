import { Mail, MapPin, MessageCircle, Phone, Sparkles } from 'lucide-react'
import { brand } from '../../config/brand'
import { business } from '../../config/business'
import { footerNav, sectionIds } from '../../data/navigation'
import { googleRating } from '../../data/googleRating'
import { serviceHeadline } from '../../data/services'
import { emailHref, phoneDisplay, phoneHref, whatsappGreeting, whatsappHref } from '../../lib/contact'
import { BrandImage } from '../ui/BrandImage'

export function SiteFooter() {
  return (
    <footer className="site-footer" id="footer">
      <div className="section-wrap footer-main">
        <div className="footer-brand">
          <a className="site-logo site-logo-footer" href={`#${sectionIds.top}`} aria-label={`${business.name}, back to top`}>
            <BrandImage asset={brand.logoOnDark} />
          </a>
          <p>Professional deep cleaning in {business.city}.</p>
        </div>
        <div className="footer-column">
          <span className="footer-label">EXPLORE</span>
          {footerNav.map((item) => (
            <a key={item.href} href={item.href}>{item.label}</a>
          ))}
        </div>
        <div className="footer-column">
          <span className="footer-label">CONTACT</span>
          <a href={phoneHref}><Phone size={15} /> {phoneDisplay}</a>
          <a href={whatsappHref(whatsappGreeting)} target="_blank" rel="noopener noreferrer"><MessageCircle size={15} /> WhatsApp</a>
          <a href={emailHref}><Mail size={15} /> {business.email}</a>
          <a href={googleRating.profileUrl} target="_blank" rel="noopener noreferrer"><MapPin size={15} /> Find us on Google</a>
          <span><MapPin size={15} /> {business.city}, {business.region}</span>
        </div>
        <div className="footer-note"><Sparkles size={22} /><p>A clean home,<br />a healthy home.</p></div>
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
