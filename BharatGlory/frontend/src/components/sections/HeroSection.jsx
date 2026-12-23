import { Button } from '../common/Button.jsx'

export function HeroSection({ content }) {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div
        className="hero-visual"
        role="img"
        aria-label={content.imageAlt}
        style={{ backgroundImage: `url(${content.image})` }}
      />
      <div className="hero-overlay" aria-hidden="true" />

      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-eyebrow">{content.eyebrow}</p>
          <h1 id="hero-title">
            Discover the
            <br />
            <em>Spiritual Essence</em>
            <br />
            of India.
          </h1>
          <p className="hero-description">{content.intro}</p>
          <div className="hero-actions">
            <Button href={content.primaryCta.href} variant="gold" icon="↓">
              {content.primaryCta.label}
            </Button>
            <Button href={content.secondaryCta.href} variant="outline-light" icon="↗">
              {content.secondaryCta.label}
            </Button>
          </div>
        </div>

        <aside className="hero-feature-card" aria-label="Featured package overview">
          <p className="hero-feature-label">{content.featureCard.label}</p>
          <strong>{content.featureCard.title}</strong>
          <p>{content.featureCard.subtitle}</p>
        </aside>
      </div>

      <div className="hero-stats-bar">
        <div className="hero-stats-grid">
          {content.stats.map((stat) => (
            <div className="hero-stat" key={stat.value}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
