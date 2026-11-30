import { Leaf, Mail, Phone } from 'lucide-react'
import { business } from '../../config/business'
import { footerNav } from '../../data/navigation'
import { emailHref, phoneHref } from '../../lib/contact'
import { Wordmark } from '../ui/Wordmark'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="section-wrap footer-main">
        <div className="footer-brand">
          <Wordmark className="wordmark-footer" />
          <p>Thoughtful care for the spaces<br />you call yours.</p>
        </div>
        <div className="footer-column">
          <span className="footer-label">EXPLORE</span>
          {footerNav.map((item) => (
            <a key={item.href} href={item.href}>{item.label}</a>
          ))}
        </div>
        <div className="footer-column">
          <span className="footer-label">SAY HELLO</span>
          <a href={phoneHref}><Phone size={14} /> {business.phone}</a>
          <a href={emailHref}><Mail size={14} /> {business.email}</a>
          <span>{business.city}, {business.region}</span>
        </div>
        <div className="footer-note"><Leaf size={21} /><p>A little more care<br />goes a long way.</p></div>
      </div>
      <div className="section-wrap footer-bottom">
        {/* The year is rendered at build time; a visitor's clock may differ, so don't flag the mismatch. */}
        <span suppressHydrationWarning>© {new Date().getFullYear()} {business.name}</span>
        <span>Made with care, for everyday spaces.</span>
        <a href="#top">BACK TO TOP ↑</a>
      </div>
    </footer>
  )
}
