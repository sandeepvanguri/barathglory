import { useState } from 'react'
import { Button } from './Button.jsx'
import { DESTINATION_OPTIONS, GROUP_SIZE_OPTIONS, PLAN_OPTIONS } from '../../data/siteContent.js'
import { buildMailtoFallback, submitContactEnquiry } from '../../services/contactApi.js'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  destination: '',
  month: '',
  group: '',
  message: '',
  website: '',
}

function validate(values) {
  const errors = {}
  const name = values.name.trim()
  const email = values.email.trim()

  if (!name) {
    errors.name = 'Please enter your name.'
  } else if (name.length < 2) {
    errors.name = 'Name must be at least 2 characters.'
  }

  if (!email) {
    errors.email = 'Please enter your email address.'
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.'
  }

  return errors
}

export function ContactForm({ contactEmail, selectedTopic, onClearTopic }) {
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [status, setStatus] = useState({
    type: 'idle',
    message: '',
    referenceCode: '',
    mailtoHref: '',
  })

  const effectiveDestination = selectedTopic || formData.destination

  const handleChange = (event) => {
    const { name, value } = event.target
    if (name === 'destination' && selectedTopic) {
      onClearTopic?.()
    }
    setFormData((prev) => ({ ...prev, [name]: value }))

    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[name]
        return next
      })
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const validationErrors = validate(formData)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setStatus({
        type: 'error',
        message: 'Please enter your name and a valid email address before submitting.',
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
      journeyType: effectiveDestination.slice(0, 80),
      interest: formData.message.trim(),
      website: formData.website,
    }

    setIsSubmitting(true)
    setErrors({})
    setStatus({
      type: 'info',
      message: 'Sending your enquiry…',
      referenceCode: '',
      mailtoHref: '',
    })

    try {
      const response = await submitContactEnquiry(payload)
      setStatus({
        type: 'success',
        message:
          response?.message ||
          'Thank you for reaching out. Our team has received your enquiry.',
        referenceCode: response?.enquiry?.referenceCode || '',
        mailtoHref: response?.mailtoHref || buildMailtoFallback(contactEmail, payload),
      })
      setFormData(INITIAL_FORM)
      onClearTopic?.()
    } catch (error) {
      if (error.details && typeof error.details === 'object') {
        const mappedErrors = { ...error.details }
        if (mappedErrors.interest) {
          mappedErrors.message = mappedErrors.interest
        }
        setErrors(mappedErrors)
      }

      setStatus({
        type: 'error',
        message: error.message || 'Unable to submit your enquiry right now.',
        referenceCode: '',
        mailtoHref: error.isNetworkError ? buildMailtoFallback(contactEmail, payload) : '',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const allKnownOptions = [...PLAN_OPTIONS, ...DESTINATION_OPTIONS]
  const hasCustomTopic = selectedTopic && !allKnownOptions.includes(selectedTopic)

  return (
    <div className="contact-form-card">
      <h3>Plan Your Journey</h3>
      <p className="contact-form-subtitle">
        Share your preferred travel dates, group size or questions — we will get back to you promptly.
      </p>

      {selectedTopic ? (
        <div className="selected-topic-banner" aria-live="polite">
          <span>Selected: {selectedTopic}</span>
          <button
            type="button"
            aria-label={`Remove ${selectedTopic}`}
            onClick={() => {
              onClearTopic?.()
              setFormData((prev) => ({ ...prev, destination: '' }))
            }}
          >
            ×
          </button>
        </div>
      ) : null}

      <form id="enquiry-form" onSubmit={handleSubmit} noValidate>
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

        <div className="form-grid-2">
          <div className="form-group">
            <label htmlFor="contact-name">Full Name *</label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your name"
              required
              value={formData.name}
              onChange={handleChange}
              aria-invalid={errors.name ? 'true' : undefined}
            />
            {errors.name ? <span className="field-error" role="alert">{errors.name}</span> : null}
          </div>

          <div className="form-group">
            <label htmlFor="contact-email">Email Address *</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
              value={formData.email}
              onChange={handleChange}
              aria-invalid={errors.email ? 'true' : undefined}
            />
            {errors.email ? <span className="field-error" role="alert">{errors.email}</span> : null}
          </div>
        </div>

        <div className="form-grid-2">
          <div className="form-group">
            <label htmlFor="contact-phone">Phone Number</label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+91 XXX-XXX-XXXX"
              value={formData.phone}
              onChange={handleChange}
              aria-invalid={errors.phone ? 'true' : undefined}
            />
            {errors.phone ? <span className="field-error" role="alert">{errors.phone}</span> : null}
          </div>

          <div className="form-group">
            <label htmlFor="contact-destination">Plan / Destination</label>
            <select
              id="contact-destination"
              name="destination"
              value={effectiveDestination}
              onChange={handleChange}
            >
              <option value="">Select plan or destination</option>
              {hasCustomTopic ? (
                <option value={selectedTopic}>{selectedTopic}</option>
              ) : null}
              <optgroup label="Travel Plans">
                {PLAN_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Destinations">
                {DESTINATION_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </optgroup>
            </select>
          </div>
        </div>

        <div className="form-grid-2">
          <div className="form-group">
            <label htmlFor="contact-month">Preferred Month</label>
            <input
              id="contact-month"
              name="month"
              type="text"
              placeholder="e.g. October / Winter"
              value={formData.month}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="contact-group">Group Size</label>
            <select
              id="contact-group"
              name="group"
              value={formData.group}
              onChange={handleChange}
            >
              <option value="">Select group size</option>
              {GROUP_SIZE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="contact-message">Message</label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            placeholder="Tell us about your travel dates, family/group needs, or customization requests…"
            value={formData.message}
            onChange={handleChange}
            aria-invalid={errors.message ? 'true' : undefined}
          />
          {errors.message ? <span className="field-error" role="alert">{errors.message}</span> : null}
        </div>

        <Button type="submit" variant="gold" disabled={isSubmitting}>
          {isSubmitting ? 'Sending Enquiry…' : 'Send Enquiry ↗'}
        </Button>

        {status.type !== 'idle' && status.message ? (
          <div
            className={`form-feedback ${status.type}`}
            role="status"
            aria-live="polite"
          >
            <div>{status.message}</div>
            {status.referenceCode || status.mailtoHref ? (
              <div className="feedback-meta">
                {status.referenceCode ? (
                  <span className="ref-badge">Ref: {status.referenceCode}</span>
                ) : null}
                {status.mailtoHref ? (
                  <a href={status.mailtoHref}>Open in email app ↗</a>
                ) : null}
              </div>
            ) : null}
          </div>
        ) : null}
      </form>
    </div>
  )
}
