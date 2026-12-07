import { Quote } from 'lucide-react'
import { Eyebrow } from '../components/ui/Eyebrow'
import { sectionIds } from '../data/navigation'
import { testimonials } from '../data/testimonials'

/**
 * Customer feedback. It renders nothing while src/data/testimonials.ts is empty, which is the case
 * until the client supplies genuine, approved testimonials. Never fill it with sample or invented text.
 */
export function TestimonialsSection() {
  if (testimonials.length === 0) return null

  return (
    <section className="testimonials section-wrap" id={sectionIds.testimonials} aria-labelledby="testimonials-heading">
      <div className="section-heading">
        <div>
          <Eyebrow>CUSTOMER FEEDBACK</Eyebrow>
          <h2 id="testimonials-heading">What customers<br /><em>say.</em></h2>
        </div>
      </div>
      <ul className="testimonial-grid">
        {testimonials.map(({ quote, name, detail }) => (
          <li key={`${name}-${quote}`}>
            <figure className="testimonial-card">
              <Quote className="testimonial-mark" size={28} aria-hidden="true" />
              <blockquote className="testimonial-quote">{quote}</blockquote>
              <figcaption className="testimonial-by">
                <strong>{name}</strong>
                {detail && <span>{detail}</span>}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  )
}
