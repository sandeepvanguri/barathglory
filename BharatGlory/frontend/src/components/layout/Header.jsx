import { useState } from 'react'
import { Wordmark } from '../common/Wordmark.jsx'

export function Header({ brand, navLinks }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleToggle = () => setMenuOpen((prev) => !prev)
  const handleClose = () => setMenuOpen(false)

  return (
    <header className="site-header" id="top">
      <Wordmark href="#top" brand={brand} />

      <button
        className="menu-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={handleToggle}
      >
        <span />
        <span />
        <span className="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
      </button>

      <nav
        id="primary-navigation"
        className={menuOpen ? 'primary-nav open' : 'primary-nav'}
        aria-label="Primary navigation"
      >
        {navLinks.map((item) => (
          <a key={item.href} href={item.href} onClick={handleClose}>
            {item.label}
          </a>
        ))}
      </nav>

      <a className="header-cta" href="#enquire">
        Plan a visit <span aria-hidden="true">↗</span>
      </a>
    </header>
  )
}
