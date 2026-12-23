import { Wordmark } from '../common/Wordmark.jsx'

export function Footer({ brand, contact }) {
  return (
    <footer className="site-footer">
      <Wordmark href="#top" brand={brand} />
      <p>{brand.tagline}</p>
      <div>
        <a href={`tel:${contact.phoneHref}`}>Call us</a>
        <a href={`mailto:${contact.email}`}>Email us</a>
      </div>
      <a className="top-link" href="#top">
        Back to top ↑
      </a>
    </footer>
  )
}
