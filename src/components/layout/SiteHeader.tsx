import { useEffect, useState } from 'react'
import { Menu, Phone, X } from 'lucide-react'
import { brand } from '../../config/brand'
import { business } from '../../config/business'
import { primaryNav, sectionIds } from '../../data/navigation'
import { cx } from '../../lib/classNames'
import { phoneDisplay, phoneHref, whatsappGreeting, whatsappHref } from '../../lib/contact'
import { BrandImage } from '../ui/BrandImage'
import { WhatsAppIcon } from '../ui/WhatsAppIcon'

/**
 * Logo left, four links in the middle, the phone call-to-action on the right (with a smaller
 * WhatsApp button, icon-only below 1100 px). Below 860 px the links and both buttons move into a menu.
 */
export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  // Escape closes the open phone menu.
  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  return (
    <header className="site-header">
      <a className="site-logo site-logo-header" href={`#${sectionIds.top}`} aria-label={`${business.name} home`} onClick={closeMenu}>
        <BrandImage asset={brand.horizontalLogo} loading="eager" />
      </a>
      <button
        type="button"
        className="menu-toggle"
        aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={menuOpen}
        aria-controls="main-navigation"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
      <nav id="main-navigation" className={cx('main-nav', menuOpen && 'is-open')} aria-label="Main navigation">
        <div className="nav-links">
          {primaryNav.map((item) => (
            <a key={item.href} href={item.href} onClick={closeMenu}>{item.label}</a>
          ))}
        </div>
        <div className="nav-actions">
          <a className="nav-cta nav-call" href={phoneHref} onClick={closeMenu}>
            <span className="nav-call-icon" aria-hidden="true"><Phone size={18} /></span>
            <span className="nav-call-text"><small>Call to book</small><strong>{phoneDisplay}</strong></span>
          </a>
          <a
            className="nav-cta nav-whatsapp"
            href={whatsappHref(whatsappGreeting)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Chat with ${business.name} on WhatsApp`}
            onClick={closeMenu}
          >
            <WhatsAppIcon size={20} /><span className="nav-whatsapp-label">WhatsApp</span>
          </a>
        </div>
      </nav>
    </header>
  )
}
