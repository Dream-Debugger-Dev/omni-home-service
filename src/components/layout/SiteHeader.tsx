import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { business } from '../../config/business'
import { primaryNav } from '../../data/navigation'
import { cx } from '../../lib/classNames'
import { EnquiryLink } from '../ui/EnquiryLink'
import { Wordmark } from '../ui/Wordmark'

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <Wordmark label={`${business.name} home`} onClick={closeMenu} />
      <button
        type="button"
        className="menu-toggle"
        aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
      <nav className={cx('main-nav', menuOpen && 'is-open')} aria-label="Main navigation">
        {primaryNav.map((item) => (
          <a key={item.href} href={item.href} onClick={closeMenu}>{item.label}</a>
        ))}
        <EnquiryLink className="nav-cta">Let’s talk <ArrowUpRight size={15} /></EnquiryLink>
      </nav>
    </header>
  )
}
