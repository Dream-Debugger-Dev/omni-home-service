import { useEffect, useState } from 'react'
import { Menu, MessageCircle, Phone, X } from 'lucide-react'
import { brand } from '../../config/brand'
import { business } from '../../config/business'
import { primaryNav, sectionIds } from '../../data/navigation'
import { cx } from '../../lib/classNames'
import { phoneHref, whatsappGreeting, whatsappHref } from '../../lib/contact'
import { BrandImage } from '../ui/BrandImage'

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
        {primaryNav.map((item) => (
          <a key={item.href} href={item.href} onClick={closeMenu}>{item.label}</a>
        ))}
        <div className="nav-actions">
          <a className="nav-cta nav-call" href={phoneHref} onClick={closeMenu}><Phone size={16} /> Call us</a>
          <a className="nav-cta nav-whatsapp" href={whatsappHref(whatsappGreeting)} target="_blank" rel="noopener noreferrer" onClick={closeMenu}>
            <MessageCircle size={16} /> WhatsApp
          </a>
        </div>
      </nav>
    </header>
  )
}
