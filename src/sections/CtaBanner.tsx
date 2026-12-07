import { ArrowRight, Phone } from 'lucide-react'
import { BrandImage } from '../components/ui/BrandImage'
import { Sparkle } from '../components/ui/Sparkle'
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon'
import { brand } from '../config/brand'
import { sectionIds } from '../data/navigation'
import { phoneHref, whatsappGreeting, whatsappHref } from '../lib/contact'

/** Full-width red banner: a short heading, one line of text and a Contact button (Call and WhatsApp stay one tap away). */
export function CtaBanner() {
  return (
    <section className="cta-banner" id={sectionIds.cta} aria-labelledby="cta-heading">
      <span className="cta-ring cta-ring-one" aria-hidden="true" />
      <span className="cta-ring cta-ring-two" aria-hidden="true" />
      <BrandImage asset={brand.watermark} className="cta-watermark" decorative />
      <Sparkle className="cta-spark cta-spark-a" />
      <Sparkle className="cta-spark cta-spark-b" />
      <div className="section-wrap cta-inner">
        <h2 id="cta-heading">A cleaner space starts with a <em>conversation.</em></h2>
        <p className="cta-text">Tell us what needs cleaning and we’ll help you with the next step.</p>
        <div className="cta-actions">
          <a className="button button-light" href={`#${sectionIds.contact}`}>Contact us <ArrowRight size={18} aria-hidden="true" /></a>
          <a className="button button-outline-light" href={phoneHref}><Phone size={18} aria-hidden="true" />Call</a>
          <a className="button button-outline-light" href={whatsappHref(whatsappGreeting)} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={20} />WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
