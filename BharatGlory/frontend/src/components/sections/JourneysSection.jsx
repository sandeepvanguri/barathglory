import { SectionHeader } from '../common/SectionHeader.jsx'

function JourneyCard({ journey, onSelectTopic }) {
  return (
    <article className="journey-card">
      <div
        className="journey-card-bg"
        aria-hidden="true"
        style={{ backgroundImage: `url(${journey.image})` }}
      />
      <span className="card-index">{journey.index}</span>
      <h3>{journey.title}</h3>
      <p>{journey.description}</p>
      <a href="#enquire" onClick={() => onSelectTopic?.(journey.title)}>
        Enquire about this journey <span aria-hidden="true">↗</span>
      </a>
    </article>
  )
}

export function JourneysSection({ content, onSelectTopic }) {
  return (
    <section className="journeys section" id="journeys" aria-labelledby="journeys-title">
      <div className="journeys-header">
        <SectionHeader id="journeys-title" kicker={content.kicker}>
          Choose a <em>way in.</em>
        </SectionHeader>
        <p>{content.description}</p>
      </div>

      <div className="journey-grid">
        {content.cards.map((journey) => (
          <JourneyCard key={journey.id} journey={journey} onSelectTopic={onSelectTopic} />
        ))}
      </div>

      <p className="journey-note">{content.note}</p>
    </section>
  )
}
