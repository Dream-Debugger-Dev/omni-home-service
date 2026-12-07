import { Check, Phone } from 'lucide-react'
import { BrandImage } from '../components/ui/BrandImage'
import { EnquiryForm } from '../components/ui/EnquiryForm'
import { Eyebrow } from '../components/ui/Eyebrow'
import { GoogleRatingBadge } from '../components/ui/GoogleRatingBadge'
import { Sparkle } from '../components/ui/Sparkle'
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon'
import { brand } from '../config/brand'
import { business } from '../config/business'
import { heroModel, imageDisclosure } from '../config/visuals'
import { propertySummary, services } from '../data/services'
import { trustPoints } from '../data/trust'
import { phoneDisplay, phoneHref, whatsappGreeting, whatsappHref } from '../lib/contact'

/**
 * Three zones on desktop, as in the reference layout (docs/design/REFERENCE_LAYOUT_ANALYSIS.md):
 * copy, buttons and the three trust points on the left; the hero model in the centre; statistics
 * and a short enquiry form on the right. Below 1200 px the panel drops under the copy and model;
 * below 900 px everything stacks (copy, model, statistics, form). The model is never cropped.
 * Only confirmed numbers are shown: the Google snapshot and the count of approved services.
 */
export function HeroSection() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="section-wrap hero-grid">
        <div className="hero-copy">
          <Eyebrow as="div">PROFESSIONAL DEEP CLEANING</Eyebrow>
          <h1 id="hero-heading">A clean home,<br />a <em>healthy</em> home.</h1>
          <p className="hero-description">
            {business.name} offers deep cleaning in {business.city} for {propertySummary}.
            Call or WhatsApp us to talk through what you need.
          </p>
          <div className="hero-actions">
            <a className="button button-red" href={phoneHref}><Phone size={18} aria-hidden="true" />Call {phoneDisplay}</a>
            <a className="button button-whatsapp" href={whatsappHref(whatsappGreeting)} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={20} />WhatsApp us
            </a>
          </div>
          <ul className="hero-points">
            {trustPoints.map(({ title }) => (
              <li key={title}>
                <span className="hero-point-icon" aria-hidden="true"><Check size={14} strokeWidth={3} /></span>
                {title}
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-art">
          {/* Decorative: the supplied cutout on a blush disc with a faint Omni watermark behind it. */}
          <div className="hero-visual" aria-hidden="true">
            <span className="hero-ring" />
            <span className="hero-disc" />
            <BrandImage asset={brand.watermark} className="hero-watermark" decorative />
            <Sparkle className="spark spark-a" />
            <Sparkle className="spark spark-b" />
            <Sparkle className="spark spark-c" />
            <BrandImage asset={heroModel} className="hero-model" decorative loading="eager" priority />
          </div>
          <p className="hero-caption">{imageDisclosure.hero}</p>
        </div>

        <aside className="hero-panel" aria-label="Statistics and quick enquiry">
          <div className="hero-stats">
            <GoogleRatingBadge />
            <div className="stat-tile">
              <span className="stat-number">{services.length}</span>
              <span className="stat-label">Cleaning services</span>
            </div>
          </div>
          <div className="hero-form-card">
            <h2 className="hero-form-title">Quick enquiry</h2>
            <EnquiryForm variant="compact" />
          </div>
        </aside>
      </div>
    </section>
  )
}
