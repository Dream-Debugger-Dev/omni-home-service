import { AboutSection } from '../sections/AboutSection'
import { ApproachSection } from '../sections/ApproachSection'
import { ContactSection } from '../sections/ContactSection'
import { FAQSection } from '../sections/FAQSection'
import { HeroSection } from '../sections/HeroSection'
import { IntroSection } from '../sections/IntroSection'
import { ServicesSection } from '../sections/ServicesSection'

export function HomePage() {
  return (
    <main id="top">
      <HeroSection />
      <IntroSection />
      <ServicesSection />
      <ApproachSection />
      <AboutSection />
      <FAQSection />
      <ContactSection />
    </main>
  )
}
