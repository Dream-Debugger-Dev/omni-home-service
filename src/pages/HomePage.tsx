import { sectionIds } from '../data/navigation'
import { AboutSection } from '../sections/AboutSection'
import { ContactSection } from '../sections/ContactSection'
import { FAQSection } from '../sections/FAQSection'
import { HeroSection } from '../sections/HeroSection'
import { ServicesSection } from '../sections/ServicesSection'
import { TrustSection } from '../sections/TrustSection'
import { WhyOmniSection } from '../sections/WhyOmniSection'

/** Section order follows docs/engineering/SITE_NAVIGATION_FLOW.md. */
export function HomePage() {
  return (
    <main id={sectionIds.top}>
      <HeroSection />
      <TrustSection />
      <ServicesSection />
      <WhyOmniSection />
      <AboutSection />
      <FAQSection />
      <ContactSection />
    </main>
  )
}
