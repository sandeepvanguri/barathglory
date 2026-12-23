import { ActionLink } from '../common/ActionLink.jsx'

export function RitualSection({ content, onSelectTopic }) {
  return (
    <section className="ritual section" aria-label="Varanasi moments">
      <div className="ritual-copy">
        <p className="kicker light">{content.kicker}</p>
        <h2>
          When the
          <br />
          <em>river glows.</em>
        </h2>
        <p>{content.description}</p>
        <ActionLink
          href={content.cta.href}
          light
          icon={content.cta.icon}
          onClick={() => onSelectTopic?.(content.cta.topic)}
        >
          {content.cta.label}
        </ActionLink>
      </div>

      <figure className="ritual-image">
        <img src={content.image} alt={content.imageAlt} />
        <figcaption>{content.caption}</figcaption>
      </figure>

      <div className="ritual-number" aria-hidden="true">
        {content.glyph}
      </div>
    </section>
  )
}
