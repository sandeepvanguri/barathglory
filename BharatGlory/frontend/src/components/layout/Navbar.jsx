import { useEffect, useState } from 'react'
import { Button } from '../common/Button.jsx'
import { IconClose, IconMenu } from '../common/Icons.jsx'
import { Wordmark } from '../common/Wordmark.jsx'

export function Navbar({ brand, navLinks }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className={isScrolled || menuOpen ? 'site-header scrolled' : 'site-header'}>
      <Wordmark href="#home" brand={brand} />

      <nav
        id="primary-navigation"
        className={menuOpen ? 'primary-nav open' : 'primary-nav'}
        aria-label="Primary navigation"
      >
        {navLinks.map((item) => (
          <a key={item.href} href={item.href} onClick={closeMenu}>
            {item.label}
          </a>
        ))}
      </nav>

      <div className="header-actions">
        <Button href="#contact" variant="gold" className="header-cta">
          Plan Your Trip <span aria-hidden="true">↗</span>
        </Button>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <IconClose /> : <IconMenu />}
        </button>
      </div>
    </header>
  )
}
