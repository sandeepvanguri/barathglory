import { ActionLink } from '../common/ActionLink.jsx'
import { Button } from '../common/Button.jsx'
import { useHeroParallax } from '../../hooks/useHeroParallax.js'

export function HeroSection({ content }) {
  const { visualRef, contentRef, noteRef } = useHeroParallax()

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div
        className="hero-visual"
        id="hero-visual"
        ref={visualRef}
        role="img"
        aria-label={content.imageAlt}
        style={{ backgroundImage: `url(${content.image})` }}
      />
      <div className="hero-wash" />
      <div className="sun-disc" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />

      <div className="hero-content" id="hero-content" ref={contentRef}>
        <p className="kicker light">{content.kicker}</p>
        <h1 id="hero-title">
          Travel by the
          <br />
          <em>oldest river.</em>
        </h1>
        <p className="hero-intro">{content.intro}</p>
        <div className="hero-actions">
          <Button href={content.primaryCta.href} icon={content.primaryCta.icon}>
            {content.primaryCta.label}
          </Button>
          <ActionLink href={content.secondaryCta.href} light icon={content.secondaryCta.icon}>
            {content.secondaryCta.label}
          </ActionLink>
        </div>
      </div>

      <aside className="hero-note" id="hero-note" ref={noteRef}>
        <span className="note-symbol" aria-hidden="true">
          {content.note.symbol}
        </span>
        <p>{content.note.eyebrow}</p>
        <strong>{content.note.title}</strong>
        <small>{content.note.caption}</small>
      </aside>

      <p className="hero-location">
        <span aria-hidden="true" /> {content.coordinates}
      </p>

      <a className="scroll-cue" href={content.scrollCue.href}>
        <span>{content.scrollCue.index}</span>
        <i aria-hidden="true" /> {content.scrollCue.label}
      </a>
    </section>
  )
}
