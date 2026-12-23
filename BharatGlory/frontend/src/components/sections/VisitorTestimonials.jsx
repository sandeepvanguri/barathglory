import { useRef } from 'react'
import { IconChevronLeft, IconChevronRight } from '../common/Icons.jsx'
import { ImageCarousel } from '../common/ImageCarousel.jsx'
import { VisitorCard } from '../common/VisitorCard.jsx'
import { useScrollReveal } from '../../hooks/useScrollReveal.js'

export function VisitorTestimonials({ visitors }) {
  const { ref, isVisible } = useScrollReveal()
  const controlsRef = useRef({ goPrev: () => {}, goNext: () => {} })

  return (
    <section
      className="section section-sand"
      id="experiences"
      aria-labelledby="experiences-title"
    >
      <div className={isVisible ? 'container reveal is-visible' : 'container reveal'} ref={ref}>
        <div className="section-head">
          <div>
            <div className="section-index">
              02 <span>PREVIOUS VISITORS’ EXPERIENCES</span>
            </div>
            <h2 id="experiences-title">
              Quiet moments,
              <br />
              shared <em>travel memories.</em>
            </h2>
          </div>

          <div className="carousel-header-actions">
            <button
              type="button"
              className="carousel-btn"
              aria-label="Previous visitor experience"
              onClick={() => controlsRef.current.goPrev()}
            >
              <IconChevronLeft />
            </button>
            <button
              type="button"
              className="carousel-btn"
              aria-label="Next visitor experience"
              onClick={() => controlsRef.current.goNext()}
            >
              <IconChevronRight />
            </button>
          </div>
        </div>

        <ImageCarousel
          items={visitors}
          speedPxPerSec={42}
          direction="ltr"
          ariaLabel="Visitor travel experiences carousel"
          onControlsReady={(controls) => {
            controlsRef.current = controls
          }}
          renderItem={(visitor) => <VisitorCard visitor={visitor} />}
          footerNote="Representative placeholder travel photography (Visitor 1–8) — swap with verified guest photos when available."
        />
      </div>
    </section>
  )
}
