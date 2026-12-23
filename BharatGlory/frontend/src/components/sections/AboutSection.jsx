import { Button } from '../common/Button.jsx'
import { useScrollReveal } from '../../hooks/useScrollReveal.js'

export function AboutSection({ content }) {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section className="section section-ivory" id="about" aria-labelledby="about-title">
      <div className={isVisible ? 'container reveal is-visible' : 'container reveal'} ref={ref}>
        <div className="about-layout">
          <div className="about-media">
            <img src={content.image} alt={content.imageAlt} loading="lazy" />
            <div className="about-float-card">
              <strong>{content.floatTitle}</strong>
              <span>{content.floatSubtitle}</span>
            </div>
          </div>

          <div className="about-copy">
            <div className="section-index">
              06 <span>ABOUT US</span>
            </div>
            <h2 id="about-title">
              Journeys built around
              <br />
              <em>meaning & comfort.</em>
            </h2>
            <p>{content.introduction}</p>
            <p>{content.philosophy}</p>

            <div className="mission-grid">
              <div className="mission-card">
                <h4>Our Mission</h4>
                <p>{content.mission}</p>
              </div>
              <div className="mission-card">
                <h4>Our Vision</h4>
                <p>{content.vision}</p>
              </div>
            </div>

            <div style={{ marginTop: 28 }}>
              <Button href="#contact" variant="navy">
                Speak With Our Team ↗
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
