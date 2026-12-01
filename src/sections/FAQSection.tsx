import { useState } from 'react'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { EnquiryLink } from '../components/ui/EnquiryLink'
import { Eyebrow } from '../components/ui/Eyebrow'
import { faqs } from '../data/faqs'
import { sectionIds } from '../data/navigation'
import { cx } from '../lib/classNames'

export function FAQSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  return (
    <section className="faq-section" id={sectionIds.faq}>
      <div className="section-wrap faq-layout">
        <div className="faq-heading">
          <Eyebrow>GOOD TO KNOW</Eyebrow>
          <h2>A few things<br /><em>you may wonder.</em></h2>
          <p>Something else on your mind? Just ask.</p>
          <EnquiryLink className="underlined-link">Ask us directly <ArrowUpRight size={16} /></EnquiryLink>
        </div>
        <div className="faq-list">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index
            return (
              <article className={cx('faq-item', isOpen && 'faq-open')} key={faq.question}>
                <h3>
                  <button
                    type="button"
                    className="faq-question"
                    id={`faq-question-${index}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                  >
                    <span><small>0{index + 1}</small>{faq.question}</span><ChevronDown size={20} aria-hidden="true" />
                  </button>
                </h3>
                {/* Closed answers stay in the HTML (hidden) so search engines can read them. */}
                <div className="faq-answer-wrap" id={`faq-answer-${index}`} role="region" aria-labelledby={`faq-question-${index}`} hidden={!isOpen}>
                  <p className="faq-answer">{faq.answer}</p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
