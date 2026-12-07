import { sectionIds } from '../data/navigation'
import { AboutSection } from '../sections/AboutSection'
import { BenefitsSection } from '../sections/BenefitsSection'
import { ContactSection } from '../sections/ContactSection'
import { CtaBanner } from '../sections/CtaBanner'
import { FAQSection } from '../sections/FAQSection'
import { GallerySection } from '../sections/GallerySection'
import { HeroSection } from '../sections/HeroSection'
import { ServicesSection } from '../sections/ServicesSection'
import { ServiceTicker } from '../sections/ServiceTicker'
import { StatsSection } from '../sections/StatsSection'
import { TestimonialsSection } from '../sections/TestimonialsSection'
import { WhyOmniSection } from '../sections/WhyOmniSection'

/**
 * Section order follows the reference layout (docs/design/REFERENCE_LAYOUT_ANALYSIS.md and
 * docs/engineering/SITE_NAVIGATION_FLOW.md): hero, benefits, services, about, moving ticker,
 * call-to-action banner, gallery, statistics, testimonials (renders nothing until genuine ones
 * exist), then how an enquiry works and the FAQ, and the contact section before the footer.
 */
export function HomePage() {
  return (
    <main id={sectionIds.top}>
      <HeroSection />
      <BenefitsSection />
      <ServicesSection />
      <AboutSection />
      <ServiceTicker />
      <CtaBanner />
      <GallerySection />
      <StatsSection />
      <TestimonialsSection />
      <WhyOmniSection />
      <FAQSection />
      <ContactSection />
    </main>
  )
}
