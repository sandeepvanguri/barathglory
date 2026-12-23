import { useEffect, useState } from 'react'
import { ContactForm } from '../common/ContactForm.jsx'
import {
  IconGlobe,
  IconInstagram,
  IconMail,
  IconMapPin,
  IconPhone,
  IconYoutube,
} from '../common/Icons.jsx'
import { fetchContactInfo } from '../../services/contactApi.js'
import { useScrollReveal } from '../../hooks/useScrollReveal.js'

const SOCIAL_ICONS = {
  instagram: IconInstagram,
  youtube: IconYoutube,
  globe: IconGlobe,
}

export function ContactSection({ initialContact, selectedTopic, onClearTopic }) {
  const [contact, setContact] = useState(initialContact)
  const { ref, isVisible } = useScrollReveal()

  useEffect(() => {
    let active = true
    fetchContactInfo()
      .then((remote) => {
        if (active && remote?.email) {
          setContact((prev) => ({ ...prev, ...remote }))
        }
      })
      .catch(() => {
        // Keep bundled contact defaults if API is unavailable.
      })
    return () => {
      active = false
    }
  }, [])

  const phoneList =
    contact.phones && contact.phones.length > 0
      ? contact.phones
      : [{ display: contact.phone, href: contact.phoneHref }]

  return (
    <section
      className="section section-navy"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className={isVisible ? 'container reveal is-visible' : 'container reveal'} ref={ref}>
        <div className="contact-layout">
          <div className="contact-info-panel">
            <div className="section-index light">
              07 <span>CONTACT US</span>
            </div>
            <h2 id="contact-title">
              Ready to plan your
              <br />
              <em>next sacred journey?</em>
            </h2>
            <p>
              Reach our team directly by phone or email, or submit an enquiry using the
              form. We are happy to discuss dates, group travel and custom itineraries.
            </p>

            <div className="contact-cards">
              <div className="contact-card">
                <div className="contact-card-icon">
                  <IconPhone />
                </div>
                <div className="contact-card-body">
                  <span>Call Us</span>
                  <div className="contact-phones-list">
                    {phoneList.map((phone) => (
                      <a key={phone.href} href={`tel:${phone.href}`}>
                        {phone.display}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="contact-card">
                <div className="contact-card-icon">
                  <IconMail />
                </div>
                <div className="contact-card-body">
                  <span>Email Us</span>
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </div>
              </div>

              <div className="contact-card">
                <div className="contact-card-icon">
                  <IconMapPin />
                </div>
                <div className="contact-card-body">
                  <span>Circuit & Departure</span>
                  <strong>{contact.location}</strong>
                  <div style={{ fontSize: 12.5, color: 'rgba(226,232,240,0.75)', marginTop: 2 }}>
                    {contact.departureCity}
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-social-row">
              <span>Follow:</span>
              {initialContact.socials.map((social) => {
                const Icon = SOCIAL_ICONS[social.kind] || IconGlobe
                return (
                  <a
                    key={social.label}
                    className="social-pill"
                    href={social.href}
                    aria-label={social.label}
                  >
                    <Icon width={16} height={16} />
                  </a>
                )
              })}
            </div>
          </div>

          <ContactForm
            contactEmail={contact.email}
            selectedTopic={selectedTopic}
            onClearTopic={onClearTopic}
          />
        </div>
      </div>
    </section>
  )
}
