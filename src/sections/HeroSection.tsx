import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react'
import { EnquiryLink } from '../components/ui/EnquiryLink'
import { Eyebrow } from '../components/ui/Eyebrow'

export function HeroSection() {
  return (
    <section className="hero section-wrap">
      <div className="hero-copy">
        <Eyebrow as="div">HOME, WORK & EVERYTHING IN BETWEEN</Eyebrow>
        <h1>Come home<br />to <em>care.</em></h1>
        <p className="hero-description">A little more thought. A little more attention. Home cleaning and maintenance that puts your space first.</p>
        <div className="hero-actions">
          <EnquiryLink className="button button-dark">Tell us what you need <ArrowUpRight size={17} /></EnquiryLink>
          <a className="text-link" href="#services">Explore services <ArrowDown size={15} /></a>
        </div>
        <div className="hero-footnote"><span className="tiny-spark"><Sparkles size={15} /></span> Thoughtful home care in Hyderabad</div>
      </div>
      <div className="hero-visual">
        <div className="hero-image" role="img" aria-label="Sunlit, thoughtfully styled modern living room" />
        <div className="image-stamp"><span>THE OMNI<br />FEELING</span><span className="stamp-star">✳</span></div>
        <div className="hero-caption"><span>01 / A FRESH PERSPECTIVE</span><span>SPACE TO BREATHE.</span></div>
        <div className="hero-side-note">A BETTER KIND OF HOME CARE</div>
      </div>
      <a className="scroll-cue" href="#services"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
    </section>
  )
}
