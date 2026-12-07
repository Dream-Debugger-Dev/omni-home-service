import { sectionIds } from '../data/navigation'
import { AboutSection } from '../sections/AboutSection'
import { BenefitsSection } from '../sections/BenefitsSection'
import { ContactSection } from '../sections/ContactSection'
import { CtaBanner } from '../sections/CtaBanner'
import { FAQSection } from '../sections/FAQSection'
import { HeroSection } from '../sections/HeroSection'
import { ServicesSection } from '../sections/ServicesSection'
import { WhyOmniSection } from '../sections/WhyOmniSection'

/** Section order follows docs/design/REFERENCE_LAYOUT_ANALYSIS.md and docs/engineering/SITE_NAVIGATION_FLOW.md. */
export function HomePage() {
  return (
    <main id={sectionIds.top}>
      <HeroSection />
      <BenefitsSection />
      <ServicesSection />
      <AboutSection />
      <CtaBanner />
      <WhyOmniSection />
      <FAQSection />
      <ContactSection />
    </main>
  )
}
