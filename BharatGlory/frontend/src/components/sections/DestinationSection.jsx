import { useState } from 'react'
import { ActionLink } from '../common/ActionLink.jsx'
import { Button } from '../common/Button.jsx'
import { IconMapPin } from '../common/Icons.jsx'
import { useScrollReveal } from '../../hooks/useScrollReveal.js'

export function DestinationSection({ destinations, onSelectTopic }) {
  const [showHighlights, setShowHighlights] = useState(false)
  const { ref, isVisible } = useScrollReveal()

  return (
    <section className="section section-ivory" id="explore" aria-labelledby="explore-title">
      <div className={isVisible ? 'container reveal is-visible' : 'container reveal'} ref={ref}>
        <div className="section-head">
          <div>
            <div className="section-index">
              01 <span>PLACES TO EXPLORE</span>
            </div>
            <h2 id="explore-title">
              Sacred chapters along
              <br />
              a <em>timeless route.</em>
            </h2>
          </div>
          <p className="section-head-copy">
            From sunrise ghats and temple courtyards to the meeting of three rivers and quiet
            Buddhist monuments, explore the destinations at the heart of our journeys.
          </p>
        </div>

        <div className="destination-grid">
          {destinations.map((place) => (
            <article className="destination-card" key={place.id}>
              <div className="destination-media">
                <img src={place.image} alt={place.imageAlt} loading="lazy" />
                <span className="destination-badge">{place.badge}</span>
              </div>

              <div className="destination-body">
                <span className="destination-location">
                  <IconMapPin width={14} height={14} />
                  {place.location}
                </span>
                <h3>{place.name}</h3>
                <p>{place.description}</p>

                {showHighlights ? (
                  <ul className="destination-highlights">
                    {place.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}

                <div className="destination-footer">
                  <ActionLink
                    href="#contact"
                    icon="↗"
                    onClick={(event) => onSelectTopic?.(place.name, event)}
                  >
                    Enquire
                  </ActionLink>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="destination-cta-row">
          <Button
            type="button"
            variant="outline"
            onClick={() => setShowHighlights((prev) => !prev)}
          >
            {showHighlights ? 'Hide Highlights' : 'Explore More Highlights ↓'}
          </Button>
        </div>
      </div>
    </section>
  )
}
