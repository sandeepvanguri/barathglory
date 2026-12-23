import { ActionLink } from '../common/ActionLink.jsx'
import { SectionHeader } from '../common/SectionHeader.jsx'
import { SectionIndex } from '../common/SectionIndex.jsx'

export function ExperienceSection({ content }) {
  return (
    <section className="intro section" id="experience" aria-labelledby="experience-title">
      <SectionIndex number={content.sectionNumber} label={content.sectionLabel} />

      <div className="intro-layout">
        <SectionHeader id="experience-title" kicker={content.kicker}>
          The journey holds
          <br />
          space for <em>meaning.</em>
        </SectionHeader>

        <div className="intro-copy">
          <p>{content.description}</p>
          <ActionLink href={content.cta.href} icon={content.cta.icon}>
            {content.cta.label}
          </ActionLink>
        </div>
      </div>

      <div className="service-strip" role="list" aria-label="Journey support">
        {content.services.map((service) => (
          <div key={service.index} role="listitem">
            <span>{service.index}</span>
            <strong>{service.title}</strong>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
