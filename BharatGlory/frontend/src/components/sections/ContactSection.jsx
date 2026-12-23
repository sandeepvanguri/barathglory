import { useEffect, useState } from 'react'
import { Button } from '../common/Button.jsx'
import { FormField } from '../common/FormField.jsx'
import { GROUP_SIZE_OPTIONS } from '../../data/siteContent.js'
import {
  buildMailtoFallback,
  fetchContactInfo,
  submitContactEnquiry,
} from '../../services/contactApi.js'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  month: '',
  group: '',
  interest: '',
  website: '',
}

function validateForm(values) {
  const errors = {}
  const trimmedName = values.name.trim()
  const trimmedEmail = values.email.trim()

  if (!trimmedName) {
    errors.name = 'Please enter your name.'
  } else if (trimmedName.length < 2) {
    errors.name = 'Name must be at least 2 characters.'
  }

  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.'
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.'
  }

  return errors
}

export function ContactSection({
  initialContact,
  selectedTopic,
  onClearTopic,
}) {
  const [contact, setContact] = useState(initialContact)
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [fieldErrors, setFieldErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [status, setStatus] = useState({
    type: 'idle',
    message: '',
    referenceCode: '',
    mailtoHref: '',
  })

  useEffect(() => {
    let active = true

    fetchContactInfo()
      .then((remoteContact) => {
        if (active && remoteContact?.email && remoteContact?.phone) {
          setContact((prev) => ({ ...prev, ...remoteContact }))
        }
      })
      .catch(() => {
        // Keep bundled fallback contact details silently when API is offline.
      })

    return () => {
      active = false
    }
  }, [])

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))

    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev }
        delete next[name]
        return next
      })
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const errors = validateForm(formData)
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors)
      setStatus({
        type: 'error',
        message: 'Please add your name and a valid email address before continuing.',
        referenceCode: '',
        mailtoHref: '',
      })
      return
    }

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      month: formData.month.trim(),
      group: formData.group,
      journeyType: selectedTopic || '',
      interest: formData.interest.trim(),
      website: formData.website,
    }

    setIsSubmitting(true)
    setFieldErrors({})
    setStatus({ type: 'idle', message: 'Sending your enquiry…', referenceCode: '', mailtoHref: '' })

    try {
      const response = await submitContactEnquiry(payload)
      setStatus({
        type: 'success',
        message:
          response?.message ||
          'Thank you for reaching out. Our team has received your enquiry.',
        referenceCode: response?.enquiry?.referenceCode || '',
        mailtoHref: response?.mailtoHref || buildMailtoFallback(contact.email, payload),
      })
      setFormData(INITIAL_FORM)
      onClearTopic?.()
    } catch (error) {
      if (error.details && typeof error.details === 'object') {
        setFieldErrors(error.details)
      }

      setStatus({
        type: 'error',
        message: error.message || 'Unable to send your enquiry right now.',
        referenceCode: '',
        mailtoHref: error.isNetworkError ? buildMailtoFallback(contact.email, payload) : '',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="enquire" id="enquire" aria-labelledby="enquire-title">
      <div className="enquire-side">
        <p className="kicker light">CONTACT ME · START WITH A CONVERSATION</p>
        <h2 id="enquire-title">
          Tell us how
          <br />
          you want to <em>travel.</em>
        </h2>
        <p>
          Share a few details and we will prepare an enquiry for the team. You can
          also contact us directly.
        </p>

        <div className="contact-list">
          <a href={`tel:${contact.phoneHref}`}>{contact.phone}</a>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </div>

        <p className="contact-meta">
          {contact.location}
          <br />
          {contact.coordinates}
        </p>
      </div>

      <form className="enquiry-form" id="enquiry-form" onSubmit={handleSubmit} noValidate>
        {selectedTopic ? (
          <div className="selected-topic" aria-live="polite">
            <span>Selected: {selectedTopic}</span>
            <button
              type="button"
              onClick={onClearTopic}
              aria-label={`Remove selected topic ${selectedTopic}`}
            >
              ×
            </button>
          </div>
        ) : null}

        <div className="honeypot-field" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input
            id="website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={formData.website}
            onChange={handleChange}
          />
        </div>

        <div className="form-row">
          <FormField
            id="name"
            name="name"
            label="Your name"
            autoComplete="name"
            required
            value={formData.name}
            onChange={handleChange}
            error={fieldErrors.name}
          />
        </div>

        <div className="form-row split-input">
          <FormField
            id="email"
            name="email"
            type="email"
            label="Email address"
            autoComplete="email"
            required
            value={formData.email}
            onChange={handleChange}
            error={fieldErrors.email}
          />
          <FormField
            id="phone"
            name="phone"
            type="tel"
            label="Phone (optional)"
            autoComplete="tel"
            placeholder="+91"
            value={formData.phone}
            onChange={handleChange}
            error={fieldErrors.phone}
          />
        </div>

        <div className="form-row split-input">
          <FormField
            id="travel-month"
            name="month"
            label="Preferred month"
            placeholder="e.g. October"
            value={formData.month}
            onChange={handleChange}
            error={fieldErrors.month}
          />
          <FormField id="group-size" label="Group size" error={fieldErrors.group}>
            <select
              id="group-size"
              name="group"
              value={formData.group}
              onChange={handleChange}
              aria-invalid={fieldErrors.group ? 'true' : undefined}
            >
              <option value="">Select</option>
              {GROUP_SIZE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </FormField>
        </div>

        <div className="form-row">
          <FormField
            id="interest"
            label="What would make this journey meaningful?"
            error={fieldErrors.interest}
          >
            <textarea
              id="interest"
              name="interest"
              rows={3}
              placeholder="River rituals, historic sites, family travel…"
              value={formData.interest}
              onChange={handleChange}
              aria-invalid={fieldErrors.interest ? 'true' : undefined}
            />
          </FormField>
        </div>

        <Button type="submit" disabled={isSubmitting} icon={isSubmitting ? '' : '↗'}>
          {isSubmitting ? 'Sending enquiry…' : 'Send my enquiry'}
        </Button>

        <p
          className={status.type === 'error' ? 'form-status error' : 'form-status'}
          id="form-status"
          role="status"
          aria-live="polite"
        >
          {status.message}
        </p>

        {status.referenceCode || status.mailtoHref ? (
          <div className="form-status-detail">
            {status.referenceCode ? (
              <span className="form-status-ref">Ref: {status.referenceCode}</span>
            ) : null}
            {status.mailtoHref ? (
              <a className="form-status-link" href={status.mailtoHref}>
                Open in email app ↗
              </a>
            ) : null}
          </div>
        ) : null}
      </form>
    </section>
  )
}
