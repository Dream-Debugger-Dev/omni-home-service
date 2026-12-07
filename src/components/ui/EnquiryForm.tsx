import { useId, useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { Mail } from 'lucide-react'
import { services } from '../../data/services'
import { cx } from '../../lib/classNames'
import { enquiryMailtoHref, whatsappHref } from '../../lib/contact'
import { WhatsAppIcon } from './WhatsAppIcon'
import { buildEnquiryMessage, enquiryLimits, openLink, validateEnquiry, type EnquiryErrors, type EnquiryValues } from '../../lib/enquiry'

type EnquiryFormProps = {
  /** `compact` (hero) leaves out the message box; `full` (contact section) has it. */
  variant?: 'compact' | 'full'
}

const emptyValues: EnquiryValues = { name: '', phone: '', service: '', message: '' }

/**
 * Enquiry form without a server. It builds a message and opens WhatsApp or the visitor's email app
 * with it ready to send (see src/lib/enquiry.ts). The visitor presses Send there. The form says so
 * plainly and never claims anything was sent, received or saved.
 */
export function EnquiryForm({ variant = 'full' }: EnquiryFormProps) {
  const uid = useId()
  const nameRef = useRef<HTMLInputElement>(null)
  const phoneRef = useRef<HTMLInputElement>(null)
  const [values, setValues] = useState<EnquiryValues>(emptyValues)
  const [errors, setErrors] = useState<EnquiryErrors>({})
  const [status, setStatus] = useState('')

  const update = (field: keyof EnquiryValues) => (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setValues((current) => ({ ...current, [field]: event.target.value }))
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null
    const channel = submitter?.value === 'email' ? 'email' : 'whatsapp'
    const found = validateEnquiry(values)
    setErrors(found)
    if (found.name || found.phone) {
      setStatus('')
      ;(found.name ? nameRef : phoneRef).current?.focus()
      return
    }
    const text = buildEnquiryMessage(values)
    if (channel === 'whatsapp') {
      openLink(whatsappHref(text), true)
      setStatus('WhatsApp is opening with your message ready. Press Send there to contact Omni. Nothing has been sent yet.')
    } else {
      openLink(enquiryMailtoHref(text), false)
      setStatus('Your email app is opening with your message ready. Press Send there to contact Omni. Nothing has been sent yet.')
    }
  }

  const id = (field: string) => `${uid}-${field}`

  return (
    <form className={cx('enquiry-form', `enquiry-form-${variant}`)} onSubmit={onSubmit} noValidate>
      <div className="field">
        <label htmlFor={id('name')}>Your name</label>
        <input
          ref={nameRef}
          id={id('name')}
          name="name"
          type="text"
          autoComplete="name"
          required
          maxLength={enquiryLimits.name}
          value={values.name}
          onChange={update('name')}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? id('name-error') : undefined}
        />
        {errors.name && <p className="field-error" id={id('name-error')}>{errors.name}</p>}
      </div>
      <div className="field">
        <label htmlFor={id('phone')}>Phone number</label>
        <input
          ref={phoneRef}
          id={id('phone')}
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
          maxLength={enquiryLimits.phone}
          value={values.phone}
          onChange={update('phone')}
          aria-invalid={errors.phone ? true : undefined}
          aria-describedby={errors.phone ? id('phone-error') : undefined}
        />
        {errors.phone && <p className="field-error" id={id('phone-error')}>{errors.phone}</p>}
      </div>
      <div className="field">
        <label htmlFor={id('service')}>Service</label>
        <select id={id('service')} name="service" value={values.service} onChange={update('service')}>
          <option value="">Not sure yet</option>
          {services.map((service) => (
            <option key={service.id} value={service.title}>{service.title}</option>
          ))}
        </select>
      </div>
      {variant === 'full' && (
        <div className="field">
          <label htmlFor={id('message')}>Message <span>(optional)</span></label>
          <textarea
            id={id('message')}
            name="message"
            rows={4}
            maxLength={enquiryLimits.message}
            value={values.message}
            onChange={update('message')}
            placeholder="Your location and what needs cleaning"
          />
        </div>
      )}
      <div className="form-actions">
        <button className="button button-whatsapp" type="submit" name="channel" value="whatsapp">
          <WhatsAppIcon size={20} />Send on WhatsApp
        </button>
        <button className="button button-outline-dark" type="submit" name="channel" value="email">
          <Mail size={18} aria-hidden="true" />Send by email
        </button>
      </div>
      <p className="form-note">This form does not send anything by itself. It opens WhatsApp or your email app with your message ready, and you press Send there.</p>
      <p className="form-status" role="status" aria-live="polite">{status}</p>
    </form>
  )
}
