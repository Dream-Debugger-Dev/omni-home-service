import { BrandImage } from '../components/ui/BrandImage'
import { Eyebrow } from '../components/ui/Eyebrow'
import { brand } from '../config/brand'

/** Dark brand-statement band below the hero. */
export function IntroSection() {
  return (
    <section className="intro-band">
      <BrandImage asset={brand.watermark} className="intro-watermark" decorative />
      <div className="section-wrap intro-inner">
        <Eyebrow light>A SPACE THAT FEELS LIKE YOURS</Eyebrow>
        <p className="intro-statement">Life happens in the details. We believe the spaces around you deserve the same <em>care</em> you give to everything that matters.</p>
      </div>
    </section>
  )
}
