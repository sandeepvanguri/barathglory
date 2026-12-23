import { useState } from 'react'
import { Button } from '../common/Button.jsx'
import { PackageCard } from '../common/PackageCard.jsx'
import { useScrollReveal } from '../../hooks/useScrollReveal.js'

export function TravelPackages({
  featured,
  packages,
  onBookPackage,
}) {
  const [showItinerary, setShowItinerary] = useState(false)
  const { ref, isVisible } = useScrollReveal()

  return (
    <section
      className="section section-ivory"
      id="packages"
      aria-labelledby="packages-title"
    >
      <div className={isVisible ? 'container reveal is-visible' : 'container reveal'} ref={ref}>
        <div className="section-head">
          <div>
            <div className="section-index">
              04 <span>TRAVEL PACKAGES</span>
            </div>
            <h2 id="packages-title">
              Thoughtfully shaped
              <br />
              <em>journeys & itineraries.</em>
            </h2>
          </div>
          <p className="section-head-copy">
            Start with our signature 4 Nights / 5 Days round-trip tour from Hyderabad, or request
            a custom plan tailored to your group, pace and dates.
          </p>
        </div>

        {/* Featured Verified Signature Package */}
        <article className="featured-package">
          <div className="featured-package-media">
            <img src={featured.image} alt={featured.imageAlt} />
            <span className="featured-package-tag">{featured.badge}</span>
          </div>

          <div className="featured-package-content">
            <div className="featured-package-meta">
              <span className="meta-chip">{featured.duration}</span>
              <span className="meta-chip">{featured.route}</span>
            </div>

            <h3>{featured.title}</h3>
            <p>{featured.description}</p>

            <div className="featured-columns">
              <div>
                <h4>Inclusions</h4>
                <ul>
                  {featured.inclusions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4>Exclusions</h4>
                <ul className="exclusion-list">
                  {featured.exclusions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="featured-actions">
              <Button
                href="#contact"
                variant="gold"
                onClick={(event) => onBookPackage?.('Plan 1 — 4 Nights / 5 Days', event)}
              >
                Book Now ↗
              </Button>
              <Button
                type="button"
                variant="outline-light"
                onClick={() => setShowItinerary((prev) => !prev)}
              >
                {showItinerary ? 'Hide Day-by-Day Itinerary' : 'View 5-Day Itinerary'}
              </Button>
            </div>
          </div>

          {showItinerary ? (
            <div className="itinerary-panel">
              <p className="kicker light">DAY-BY-DAY ITINERARY</p>
              <div className="itinerary-grid">
                {featured.itinerary.map((stop) => (
                  <div className="itinerary-day" key={stop.day}>
                    <span>{stop.day}</span>
                    <h4>{stop.title}</h4>
                    <p>{stop.details}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </article>

        <div className="package-grid-header">
          <p className="kicker">TRAVEL PLANS</p>
          <h3>Choose your plan</h3>
        </div>

        <div className="package-grid">
          {packages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} onBook={onBookPackage} />
          ))}
        </div>
      </div>
    </section>
  )
}
