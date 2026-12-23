import { SectionHeader } from '../common/SectionHeader.jsx'
import { SectionIndex } from '../common/SectionIndex.jsx'

function PlaceRow({ place, onSelectTopic }) {
  return (
    <article className="place-row">
      <span className="place-no">{place.code}</span>
      <div>
        <h3>{place.name}</h3>
        <p>{place.description}</p>
      </div>
      <span className="place-tag">{place.tag}</span>
      <a
        href="#enquire"
        aria-label={`Ask about ${place.name}`}
        onClick={() => onSelectTopic?.(place.name)}
      >
        ↗
      </a>
    </article>
  )
}

export function PlacesSection({ content, onSelectTopic }) {
  const { detour } = content

  return (
    <section className="places section" id="places" aria-labelledby="places-title">
      <SectionIndex number={content.sectionNumber} label={content.sectionLabel} />

      <div className="places-heading">
        <SectionHeader id="places-title" kicker={content.kicker}>
          A route with
          <br />
          <em>its own rhythm.</em>
        </SectionHeader>
      </div>

      <div className="place-ledger">
        {content.chapters.map((place) => (
          <PlaceRow key={place.code} place={place} onSelectTopic={onSelectTopic} />
        ))}
      </div>

      <div className="sarnath-feature">
        <img src={detour.image} alt={detour.imageAlt} />
        <div>
          <p className="kicker light">{detour.kicker}</p>
          <h3>{detour.title}</h3>
          <p>{detour.description}</p>
          <span>{detour.meta}</span>
        </div>
      </div>
    </section>
  )
}
