import { useState, type ReactNode } from 'react'
import { ArrowDown, ArrowUpRight, Check, ChevronDown, Menu, X, Mail, Phone, Sparkles, Home, Building2, Wrench, Leaf } from 'lucide-react'
import { business } from './config/business'

const services = [
  { number: '01', icon: Home, title: 'Home cleaning', description: 'A considered clean for the spaces you live in, unwind in and make your own.', note: 'For everyday living' },
  { number: '02', icon: Building2, title: 'Workplace cleaning', description: 'Thoughtful care for workspaces where people meet, focus and get things done.', note: 'For work and business' },
  { number: '03', icon: Wrench, title: 'Home maintenance', description: 'Practical help in keeping your space feeling cared for and ready for what’s next.', note: 'For the details that matter' },
]

const faqs = [
  { question: 'How do I enquire about a service?', answer: 'Call the Omni Home Service team or send an email. Share a little about your space and what you need, and the team can guide you on the next step.' },
  { question: 'Which areas do you serve?', answer: 'Omni Home Service is based in Hyderabad. Please contact the team to confirm availability for your specific location.' },
  { question: 'Can I request a quote?', answer: 'Yes. Get in touch with details about your space and the service you have in mind so the team can discuss your requirements.' },
]

function ContactLink({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <a className={className} href={'mailto:' + business.email + '?subject=Enquiry%20for%20Omni%20Home%20Service'}>{children}</a>
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <div className="topline">
        <span><span className="topline-dot" /> A little more care for the spaces you call yours</span>
        <a href={'tel:' + business.phone}>Speak with our team <ArrowUpRight size={13} /></a>
      </div>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Omni Home Service home" onClick={closeMenu}>
          <span className="wordmark-symbol" aria-hidden="true"><span /><span /><span /></span>
          <span>omni<span className="wordmark-light">.</span><small>HOME SERVICE</small></span>
        </a>
        <button className="menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={'main-nav ' + (menuOpen ? 'is-open' : '')} aria-label="Main navigation">
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#approach" onClick={closeMenu}>Our approach</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#faq" onClick={closeMenu}>FAQs</a>
          <ContactLink className="nav-cta">Let’s talk <ArrowUpRight size={15} /></ContactLink>
        </nav>
      </header>

      <main id="top">
        <section className="hero section-wrap">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> HOME, WORK & EVERYTHING IN BETWEEN</div>
            <h1>Come home<br />to <em>care.</em></h1>
            <p className="hero-description">A little more thought. A little more attention. Home cleaning and maintenance that puts your space first.</p>
            <div className="hero-actions">
              <ContactLink className="button button-dark">Tell us what you need <ArrowUpRight size={17} /></ContactLink>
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

        <section className="intro-band">
          <div className="section-wrap intro-inner">
            <p className="eyebrow eyebrow-light">A SPACE THAT FEELS LIKE YOURS</p>
            <p className="intro-statement">Life happens in the details. We believe the spaces around you deserve the same <em>care</em> you give to everything that matters.</p>
            <span className="intro-mark">O.</span>
          </div>
        </section>

        <section className="services section-wrap" id="services">
          <div className="section-heading">
            <div><p className="eyebrow"><span className="eyebrow-line" /> WHAT WE CAN HELP WITH</p><h2>Care for every<br /><em>kind of space.</em></h2></div>
            <p className="section-aside">From the comfort of home to the rhythm of work, tell us what your space needs.</p>
          </div>
          <div className="service-grid">
            {services.map((service) => {
              const Icon = service.icon
              return (
                <article className="service-card" key={service.number}>
                  <div className="service-card-top"><span>{service.number}</span><span className="service-icon"><Icon size={22} strokeWidth={1.5} /></span></div>
                  <div className="service-card-bottom">
                    <p className="service-note">{service.note}</p><h3>{service.title}</h3><p>{service.description}</p>
                    <ContactLink className="card-link">Enquire about this <ArrowUpRight size={16} /></ContactLink>
                  </div>
                </article>
              )
            })}
          </div>
          <p className="content-note">Service availability and exact inclusions are confirmed directly with the Omni team.</p>
        </section>

        <section className="approach" id="approach">
          <div className="approach-image" role="img" aria-label="Warm, minimal home interior with natural materials" />
          <div className="approach-copy">
            <p className="eyebrow eyebrow-light"><span className="eyebrow-line" /> THE WAY WE SEE IT</p>
            <h2>Good care is<br />in the <em>details.</em></h2>
            <p className="approach-text">Every space has its own rhythm. The right conversation helps us understand yours, so we can talk through what needs attention and how to move forward.</p>
            <div className="approach-points">
              <div><span><Check size={15} /></span><p><strong>Start with a conversation</strong><small>Tell us about your space and requirements.</small></p></div>
              <div><span><Check size={15} /></span><p><strong>Understand what matters</strong><small>Discuss the service and details you have in mind.</small></p></div>
              <div><span><Check size={15} /></span><p><strong>Plan the next step</strong><small>Connect with our team to discuss availability.</small></p></div>
            </div>
            <ContactLink className="button button-lime">Start a conversation <ArrowUpRight size={17} /></ContactLink>
          </div>
        </section>

        <section className="about section-wrap" id="about">
          <div className="about-label"><p className="eyebrow"><span className="eyebrow-line" /> A NOTE ABOUT OMNI</p><span className="about-decoration">✳</span></div>
          <div className="about-content">
            <h2>More than a task.<br /><em>A feeling.</em></h2>
            <p>Omni Home Service is here to help you care for the spaces that make up your everyday. Based in Hyderabad, we bring home cleaning and maintenance into one simple conversation.</p>
            <p>Have a question or a specific requirement? We’d love to hear what you have in mind.</p>
            <a className="underlined-link" href={'mailto:' + business.email}>Get to know us <ArrowUpRight size={16} /></a>
          </div>
        </section>

        <section className="faq-section" id="faq">
          <div className="section-wrap faq-layout">
            <div className="faq-heading">
              <p className="eyebrow"><span className="eyebrow-line" /> GOOD TO KNOW</p>
              <h2>A few things<br /><em>you may wonder.</em></h2>
              <p>Something else on your mind? Just ask.</p>
              <ContactLink className="underlined-link">Ask us directly <ArrowUpRight size={16} /></ContactLink>
            </div>
            <div className="faq-list">
              {faqs.map((faq, index) => (
                <article className={'faq-item ' + (openFaq === index ? 'faq-open' : '')} key={faq.question}>
                  <button className="faq-question" aria-expanded={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? null : index)}>
                    <span><small>0{index + 1}</small>{faq.question}</span><ChevronDown size={19} />
                  </button>
                  {openFaq === index && <p className="faq-answer">{faq.answer}</p>}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-cta section-wrap" id="contact">
          <div className="contact-orbit orbit-one" /><div className="contact-orbit orbit-two" />
          <p className="eyebrow eyebrow-light"><span className="eyebrow-line" /> YOUR SPACE, YOUR CALL</p>
          <h2>Shall we make<br />room for <em>better?</em></h2>
          <p className="contact-description">Tell us what you’re looking for. We’ll take it from there, one conversation at a time.</p>
          <ContactLink className="button button-lime">Get in touch <ArrowUpRight size={17} /></ContactLink>
          <span className="cta-flower">✳</span>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-wrap footer-main">
          <div className="footer-brand">
            <a className="wordmark wordmark-footer" href="#top"><span className="wordmark-symbol" aria-hidden="true"><span /><span /><span /></span><span>omni<span className="wordmark-light">.</span><small>HOME SERVICE</small></span></a>
            <p>Thoughtful care for the spaces<br />you call yours.</p>
          </div>
          <div className="footer-column"><span className="footer-label">EXPLORE</span><a href="#services">Services</a><a href="#approach">Our approach</a><a href="#about">About Omni</a><a href="#faq">FAQs</a></div>
          <div className="footer-column"><span className="footer-label">SAY HELLO</span><a href={'tel:' + business.phone}><Phone size={14} /> {business.phone}</a><a href={'mailto:' + business.email}><Mail size={14} /> {business.email}</a><span>Hyderabad, Telangana</span></div>
          <div className="footer-note"><Leaf size={21} /><p>A little more care<br />goes a long way.</p></div>
        </div>
        <div className="section-wrap footer-bottom"><span>© {new Date().getFullYear()} Omni Home Service</span><span>Made with care, for everyday spaces.</span><a href="#top">BACK TO TOP ↑</a></div>
      </footer>
    </div>
  )
}
