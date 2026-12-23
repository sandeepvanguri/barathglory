import { useEffect, useState } from 'react'
import { Button } from '../common/Button.jsx'
import { IconClose } from '../common/Icons.jsx'
import { useScrollReveal } from '../../hooks/useScrollReveal.js'

export function DestinationGallery({ items }) {
  const [expanded, setExpanded] = useState(false)
  const [activeItem, setActiveItem] = useState(null)
  const { ref, isVisible } = useScrollReveal()

  useEffect(() => {
    if (!activeItem) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setActiveItem(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeItem])

  const visibleItems = expanded ? items : items.slice(0, 6)

  return (
    <section
      className="section section-navy"
      id="destinations"
      aria-labelledby="gallery-title"
    >
      <div className={isVisible ? 'container reveal is-visible' : 'container reveal'} ref={ref}>
        <div className="section-head">
          <div>
            <div className="section-index light">
              03 <span>PLACES WE HAVE VISITED</span>
            </div>
            <h2 id="gallery-title">
              A gallery of
              <br />
              <em>living heritage.</em>
            </h2>
          </div>
          <p className="section-head-copy light">
            Selected views across Varanasi, Ayodhya, Prayagraj and Sarnath — click any
            photograph to inspect it closer.
          </p>
        </div>

        <div className="gallery-masonry">
          {visibleItems.map((item) => (
            <figure
              key={item.id}
              className={`gallery-tile ${item.size}`}
              role="button"
              tabIndex={0}
              aria-label={`View ${item.title} in ${item.region}`}
              onClick={() => setActiveItem(item)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  setActiveItem(item)
                }
              }}
            >
              <img src={item.image} alt={item.title} loading="lazy" />
              <div className="gallery-overlay">
                <span className="gallery-region">{item.region}</span>
                <figcaption>{item.title}</figcaption>
                <p className="gallery-caption">{item.caption}</p>
              </div>
            </figure>
          ))}
        </div>

        {items.length > 6 ? (
          <div className="gallery-actions">
            <Button
              type="button"
              variant="outline-light"
              onClick={() => setExpanded((prev) => !prev)}
            >
              {expanded ? 'Show Fewer Photos' : `Explore All ${items.length} Destinations ↓`}
            </Button>
          </div>
        ) : null}
      </div>

      {activeItem ? (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setActiveItem(null)}
        >
          <div className="lightbox-card" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close"
              aria-label="Close image preview"
              onClick={() => setActiveItem(null)}
            >
              <IconClose />
            </button>
            <img src={activeItem.image} alt={activeItem.title} />
            <div className="lightbox-meta">
              <div>
                <span className="gallery-region">{activeItem.region}</span>
                <h3>{activeItem.title}</h3>
                <p>{activeItem.caption}</p>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  )
}
