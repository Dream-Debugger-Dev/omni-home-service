import { Eyebrow } from '../components/ui/Eyebrow'

/** Dark brand-statement band below the hero. */
export function IntroSection() {
  return (
    <section className="intro-band">
      <div className="section-wrap intro-inner">
        <Eyebrow light line={false}>A SPACE THAT FEELS LIKE YOURS</Eyebrow>
        <p className="intro-statement">Life happens in the details. We believe the spaces around you deserve the same <em>care</em> you give to everything that matters.</p>
        <span className="intro-mark">O.</span>
      </div>
    </section>
  )
}
