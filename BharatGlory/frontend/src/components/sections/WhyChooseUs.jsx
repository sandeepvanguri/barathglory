import {
  IconCalendar,
  IconCar,
  IconCompass,
  IconHeadset,
  IconHeart,
  IconReceipt,
} from '../common/Icons.jsx'
import { useScrollReveal } from '../../hooks/useScrollReveal.js'

const ICON_MAP = {
  compass: IconCompass,
  calendar: IconCalendar,
  car: IconCar,
  headset: IconHeadset,
  receipt: IconReceipt,
  heart: IconHeart,
}

export function WhyChooseUs({ pillars }) {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section
      className="section section-sand"
      id="why-us"
      aria-labelledby="why-title"
    >
      <div className={isVisible ? 'container reveal is-visible' : 'container reveal'} ref={ref}>
        <div className="section-head-centered">
          <div className="section-index">
            05 <span>WHY CHOOSE US</span>
          </div>
          <h2 id="why-title">
            Planned with care,
            <br />
            guided with <em>clarity.</em>
          </h2>
          <p>
            Every detail from Hyderabad round-trip coordination to daily meals and AC
            sightseeing is structured so you can travel comfortably and with confidence.
          </p>
        </div>

        <div className="trust-grid">
          {pillars.map((pillar) => {
            const Icon = ICON_MAP[pillar.icon] || IconCompass
            return (
              <article className="trust-card" key={pillar.id}>
                <div className="trust-icon">
                  <Icon width={24} height={24} />
                </div>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
