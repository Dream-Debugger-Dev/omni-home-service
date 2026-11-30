import { ArrowUpRight } from 'lucide-react'
import { Eyebrow } from '../components/ui/Eyebrow'
import { emailHref } from '../lib/contact'

export function AboutSection() {
  return (
    <section className="about section-wrap" id="about">
      <div className="about-label">
        <Eyebrow>A NOTE ABOUT OMNI</Eyebrow>
        <span className="about-decoration">✳</span>
      </div>
      <div className="about-content">
        <h2>More than a task.<br /><em>A feeling.</em></h2>
        <p>Omni Home Service is here to help you care for the spaces that make up your everyday. Based in Hyderabad, we bring home cleaning and maintenance into one simple conversation.</p>
        <p>Have a question or a specific requirement? We’d love to hear what you have in mind.</p>
        <a className="underlined-link" href={emailHref}>Get to know us <ArrowUpRight size={16} /></a>
      </div>
    </section>
  )
}
