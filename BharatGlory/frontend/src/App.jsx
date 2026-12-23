import { useState } from 'react'
import { Footer } from './components/layout/Footer.jsx'
import { Navbar } from './components/layout/Navbar.jsx'
import { AboutSection } from './components/sections/AboutSection.jsx'
import { ContactSection } from './components/sections/ContactSection.jsx'
import { DestinationGallery } from './components/sections/DestinationGallery.jsx'
import { DestinationSection } from './components/sections/DestinationSection.jsx'
import { HeroSection } from './components/sections/HeroSection.jsx'
import { TravelPackages } from './components/sections/TravelPackages.jsx'
import { VisitorTestimonials } from './components/sections/VisitorTestimonials.jsx'
import { WhyChooseUs } from './components/sections/WhyChooseUs.jsx'
import {
  ABOUT_CONTENT,
  BRAND,
  CONTACT_DETAILS,
  DESTINATIONS,
  FEATURED_PACKAGE,
  GALLERY_ITEMS,
  HERO_CONTENT,
  NAV_LINKS,
  PACKAGES,
  TRUST_PILLARS,
  VISITOR_EXPERIENCES,
} from './data/siteContent.js'

export default function App() {
  const [selectedTopic, setSelectedTopic] = useState('')

  const handleSelectTopic = (topic, event) => {
    event?.preventDefault()
    setSelectedTopic(topic)
    const contactSection = document.getElementById('contact')
    contactSection?.scrollIntoView({ behavior: 'smooth' })
    window.setTimeout(() => {
      document.getElementById('contact-name')?.focus({ preventScroll: true })
    }, 450)
  }

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <Navbar brand={BRAND} navLinks={NAV_LINKS} />

      <main id="main-content">
        <HeroSection content={HERO_CONTENT} />

        <DestinationSection
          destinations={DESTINATIONS}
          onSelectTopic={handleSelectTopic}
        />

        <VisitorTestimonials visitors={VISITOR_EXPERIENCES} />

        <DestinationGallery items={GALLERY_ITEMS} />

        <TravelPackages
          featured={FEATURED_PACKAGE}
          packages={PACKAGES}
          onBookPackage={handleSelectTopic}
        />

        <WhyChooseUs pillars={TRUST_PILLARS} />

        <AboutSection content={ABOUT_CONTENT} />

        <ContactSection
          initialContact={CONTACT_DETAILS}
          selectedTopic={selectedTopic}
          onClearTopic={() => setSelectedTopic('')}
        />
      </main>

      <Footer
        brand={BRAND}
        navLinks={NAV_LINKS}
        destinations={DESTINATIONS}
        contact={CONTACT_DETAILS}
      />
    </>
  )
}
