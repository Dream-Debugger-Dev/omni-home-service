import { ArrowUpRight } from 'lucide-react'
import { EnquiryLink } from '../components/ui/EnquiryLink'
import { Eyebrow } from '../components/ui/Eyebrow'

export function ContactSection() {
  return (
    <section className="contact-cta section-wrap" id="contact">
      <div className="contact-orbit orbit-one" />
      <div className="contact-orbit orbit-two" />
      <Eyebrow light>YOUR SPACE, YOUR CALL</Eyebrow>
      <h2>Shall we make<br />room for <em>better?</em></h2>
      <p className="contact-description">Tell us what you’re looking for. We’ll take it from there, one conversation at a time.</p>
      <EnquiryLink className="button button-lime">Get in touch <ArrowUpRight size={17} /></EnquiryLink>
      <span className="cta-flower">✳</span>
    </section>
  )
}
