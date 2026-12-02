import { ArrowDown, MessageCircle, Phone } from 'lucide-react'
import { BrandImage } from '../components/ui/BrandImage'
import { Eyebrow } from '../components/ui/Eyebrow'
import { GoogleRatingBadge } from '../components/ui/GoogleRatingBadge'
import { Sparkle } from '../components/ui/Sparkle'
import { brand } from '../config/brand'
import { business } from '../config/business'
import { sectionIds } from '../data/navigation'
import { heroServices, propertySummary } from '../data/services'
import { phoneDisplay, phoneHref, whatsappGreeting, whatsappHref } from '../lib/contact'

export function HeroSection() {
  return (
    <section className="hero section-wrap">
      <div className="hero-copy">
        <Eyebrow as="div">PROFESSIONAL DEEP CLEANING</Eyebrow>
        <h1>A clean home,<br />a <em>healthy</em> home.</h1>
        <p className="hero-description">
          {business.name} offers deep cleaning in {business.city} for {propertySummary}.
          Call or WhatsApp us to talk through what you need.
        </p>
        <div className="hero-actions">
          <a className="button button-red" href={phoneHref}><Phone size={18} /> Call {phoneDisplay}</a>
          <a className="button button-whatsapp" href={whatsappHref(whatsappGreeting)} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={18} /> WhatsApp us
          </a>
        </div>
        <div className="hero-rating"><GoogleRatingBadge variant="compact" /></div>
        <a className="text-link hero-more" href={`#${sectionIds.services}`}>Explore our services <ArrowDown size={15} /></a>
      </div>

      {/* Decorative: the supplied red brand mark with four of the services around it (src/data/services.ts). */}
      <div className="hero-visual" aria-hidden="true">
        <span className="hero-ring" />
        <span className="hero-disc" />
        <BrandImage asset={brand.brandMarkRed} className="hero-mark" decorative loading="eager" />
        <Sparkle className="spark spark-a" />
        <Sparkle className="spark spark-b" />
        <Sparkle className="spark spark-c" />
        <Sparkle className="spark spark-d" />
        {heroServices.map(({ id, icon: Icon, short }, index) => (
          <span className={`orbit-chip orbit-0${index + 1}`} key={id}>
            <span className="chip-icon"><Icon size={16} strokeWidth={2} /></span>
            {short}
          </span>
        ))}
      </div>
    </section>
  )
}
