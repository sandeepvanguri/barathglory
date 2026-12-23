import { IconGlobe, IconInstagram, IconYoutube } from '../common/Icons.jsx'
import { Wordmark } from '../common/Wordmark.jsx'

const SOCIAL_ICONS = {
  instagram: IconInstagram,
  youtube: IconYoutube,
  globe: IconGlobe,
}

export function Footer({ brand, navLinks, destinations, contact }) {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <Wordmark href="#home" brand={brand} />
          <p>{brand.tagline}</p>
          <div className="footer-social">
            {contact.socials.map((social) => {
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

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Destinations</h4>
          <ul>
            {destinations.map((place) => (
              <li key={place.id}>
                <a href="#explore">{place.name}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Contact Details</h4>
          <ul>
            {(contact.phones || [{ display: contact.phone, href: contact.phoneHref }]).map((p) => (
              <li key={p.href}>
                <a href={`tel:${p.href}`}>{p.display}</a>
              </li>
            ))}
            <li>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </li>
          </ul>
          <p className="footer-contact-note">
            {contact.location}
            <br />
            {contact.departureCity}
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {year} {brand.name} ({brand.subline}). All rights reserved.</span>
        <a className="footer-top-link" href="#home">
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}
