import { useState } from 'react'
import { Footer } from './components/layout/Footer.jsx'
import { Header } from './components/layout/Header.jsx'
import { ContactSection } from './components/sections/ContactSection.jsx'
import { ExperienceSection } from './components/sections/ExperienceSection.jsx'
import { HeroSection } from './components/sections/HeroSection.jsx'
import { JourneysSection } from './components/sections/JourneysSection.jsx'
import { PlacesSection } from './components/sections/PlacesSection.jsx'
import { RitualSection } from './components/sections/RitualSection.jsx'
import {
  BRAND,
  CONTACT_DETAILS,
  EXPERIENCE_CONTENT,
  HERO_CONTENT,
  JOURNEYS_CONTENT,
  NAV_LINKS,
  PLACES_CONTENT,
  RITUAL_CONTENT,
} from './data/siteContent.js'

export default function App() {
  const [selectedTopic, setSelectedTopic] = useState('')

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <Header brand={BRAND} navLinks={NAV_LINKS} />

      <main id="main-content">
        <HeroSection content={HERO_CONTENT} />
        <ExperienceSection content={EXPERIENCE_CONTENT} />
        <RitualSection content={RITUAL_CONTENT} onSelectTopic={setSelectedTopic} />
        <PlacesSection content={PLACES_CONTENT} onSelectTopic={setSelectedTopic} />
        <JourneysSection content={JOURNEYS_CONTENT} onSelectTopic={setSelectedTopic} />
        <ContactSection
          initialContact={CONTACT_DETAILS}
          selectedTopic={selectedTopic}
          onClearTopic={() => setSelectedTopic('')}
        />
      </main>

      <Footer brand={BRAND} contact={CONTACT_DETAILS} />
    </>
  )
}
