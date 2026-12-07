import { useEffect, useState } from 'react'
import { Phone } from 'lucide-react'
import { business } from '../../config/business'
import { sectionIds } from '../../data/navigation'
import { cx } from '../../lib/classNames'
import { phoneDisplay, phoneHref, whatsappGreeting, whatsappHref } from '../../lib/contact'
import { WhatsAppIcon } from '../ui/WhatsAppIcon'

/** Sections that already carry the full set of contact actions; the quick actions step aside there. */
const stepAsideFor = [sectionIds.cta, sectionIds.contact, 'footer']

/**
 * Persistent contact actions.
 * - Phones (680px and below): a bottom dock with Call and WhatsApp.
 * - Larger screens: a round floating WhatsApp button (its label shows on hover and keyboard focus).
 * It fades out while the contact section or footer is on screen, so it never covers those
 * controls, and it keeps clear of the browser's safe areas (see quick-contact.css).
 * It starts visible on the server and the client alike, so hydration matches.
 */
export function QuickContact() {
  const [steppedAside, setSteppedAside] = useState(false)

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    const onScreen = new Set<Element>()
    // The bottom margin counts a section as "on screen" slightly before it reaches the dock.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) onScreen.add(entry.target)
          else onScreen.delete(entry.target)
        }
        setSteppedAside(onScreen.size > 0)
      },
      { rootMargin: '0px 0px -80px 0px' },
    )
    for (const id of stepAsideFor) {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    }
    return () => observer.disconnect()
  }, [])

  return (
    <aside className={cx('quick-contact', steppedAside && 'is-hidden')} aria-label="Quick contact">
      <a className="qc-button qc-call" href={phoneHref} aria-label={`Call ${business.name} on ${phoneDisplay}`}>
        <Phone size={20} aria-hidden="true" />
        <span className="qc-text">Call</span>
      </a>
      <a
        className="qc-button qc-whatsapp"
        href={whatsappHref(whatsappGreeting)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with ${business.name} on WhatsApp`}
      >
        <WhatsAppIcon size={28} />
        <span className="qc-text">WhatsApp</span>
      </a>
    </aside>
  )
}
