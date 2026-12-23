import { useCallback, useEffect, useRef, useState } from 'react'

function getGapPx() {
  return 24
}

export function ImageCarousel({
  items,
  renderItem,
  speedPxPerSec = 42,
  direction = 'ltr',
  ariaLabel = 'Image carousel',
  footerNote,
  onControlsReady,
}) {
  const viewportRef = useRef(null)
  const trackRef = useRef(null)
  const offsetRef = useRef(0)
  const loopWidthRef = useRef(0)
  const pausedRef = useRef(false)
  const dragRef = useRef({ active: false, startX: 0, startOffset: 0 })
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const applyTransform = useCallback((value) => {
    const track = trackRef.current
    if (!track) return
    track.style.transform = `translate3d(${value}px, 0, 0)`
  }, [])

  const wrapOffset = useCallback((value, loopWidth) => {
    if (loopWidth <= 0) return 0
    let wrapped = value
    while (wrapped > 0) wrapped -= loopWidth
    while (wrapped <= -loopWidth) wrapped += loopWidth
    return wrapped
  }, [])

  const measure = useCallback(() => {
    const track = trackRef.current
    if (!track || items.length === 0) return
    const firstSetWidth = track.scrollWidth / 2
    loopWidthRef.current = firstSetWidth
    if (offsetRef.current === 0 && direction === 'ltr') {
      offsetRef.current = -firstSetWidth / 2
    } else {
      offsetRef.current = wrapOffset(offsetRef.current, firstSetWidth)
    }
    applyTransform(offsetRef.current)
  }, [items.length, direction, wrapOffset, applyTransform])

  useEffect(() => {
    measure()
    window.addEventListener('resize', measure)
    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null
    if (resizeObserver && trackRef.current) {
      resizeObserver.observe(trackRef.current)
    }
    return () => {
      window.removeEventListener('resize', measure)
      resizeObserver?.disconnect()
    }
  }, [measure])

  const nudgeBySlides = useCallback(
    (slideDelta) => {
      const track = trackRef.current
      if (!track || items.length === 0) return
      const firstSlide = track.querySelector('.carousel-slide')
      const step = firstSlide ? firstSlide.getBoundingClientRect().width + getGapPx() : 320
      const next = wrapOffset(offsetRef.current + slideDelta * step, loopWidthRef.current)
      offsetRef.current = next
      applyTransform(next)
      const ratio = loopWidthRef.current > 0 ? Math.abs(next) / loopWidthRef.current : 0
      setActiveIndex(Math.round(ratio * items.length) % items.length)
    },
    [items.length, wrapOffset, applyTransform],
  )

  const jumpToIndex = useCallback(
    (targetIdx) => {
      const loopWidth = loopWidthRef.current
      if (loopWidth <= 0 || items.length === 0) return
      const step = loopWidth / items.length
      const next = wrapOffset(-targetIdx * step, loopWidth)
      offsetRef.current = next
      applyTransform(next)
      setActiveIndex(targetIdx)
    },
    [items.length, wrapOffset, applyTransform],
  )

  const goPrev = useCallback(() => nudgeBySlides(1), [nudgeBySlides])
  const goNext = useCallback(() => nudgeBySlides(-1), [nudgeBySlides])

  useEffect(() => {
    onControlsReady?.({ goPrev, goNext })
  }, [goPrev, goNext, onControlsReady])

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return undefined

    let frameId = null
    let lastTime = performance.now()
    let lastReportedIndex = -1
    const sign = direction === 'ltr' ? 1 : -1

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now

      if (!pausedRef.current && !dragRef.current.active && loopWidthRef.current > 0) {
        offsetRef.current = wrapOffset(
          offsetRef.current + sign * speedPxPerSec * dt,
          loopWidthRef.current,
        )
        applyTransform(offsetRef.current)

        const ratio = Math.abs(offsetRef.current) / loopWidthRef.current
        const computedIndex = Math.floor(ratio * items.length) % items.length
        if (computedIndex !== lastReportedIndex) {
          lastReportedIndex = computedIndex
          setActiveIndex(computedIndex)
        }
      }

      frameId = requestAnimationFrame(tick)
    }

    frameId = requestAnimationFrame(tick)
    return () => {
      if (frameId !== null) cancelAnimationFrame(frameId)
    }
  }, [direction, speedPxPerSec, items.length, wrapOffset, applyTransform])

  const setPaused = (value) => {
    pausedRef.current = value
    setIsPaused(value)
  }

  const handlePointerDown = (event) => {
    dragRef.current = {
      active: true,
      startX: event.clientX,
      startOffset: offsetRef.current,
    }
    viewportRef.current?.setPointerCapture?.(event.pointerId)
    setPaused(true)
  }

  const handlePointerMove = (event) => {
    if (!dragRef.current.active) return
    const delta = event.clientX - dragRef.current.startX
    offsetRef.current = wrapOffset(
      dragRef.current.startOffset + delta,
      loopWidthRef.current,
    )
    applyTransform(offsetRef.current)
  }

  const handlePointerUp = () => {
    if (!dragRef.current.active) return
    dragRef.current.active = false
    setPaused(false)
  }

  const loopItems = [...items, ...items]

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        if (!dragRef.current.active) setPaused(false)
      }}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        ref={viewportRef}
        className="carousel-viewport carousel-marquee-viewport"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <div ref={trackRef} className="carousel-track carousel-track-continuous">
          {loopItems.map((item, idx) => {
            const isClone = idx >= items.length
            return (
              <div
                className="carousel-slide"
                key={`${item.id ?? idx}-${isClone ? 'clone' : 'orig'}`}
                aria-hidden={isClone ? 'true' : undefined}
              >
                {renderItem(item, idx % items.length)}
              </div>
            )
          })}
        </div>
      </div>

      <div className="carousel-controls-bottom">
        <div className="carousel-dots" role="tablist" aria-label="Carousel slides">
          {items.map((item, dotIdx) => (
            <button
              key={item.id ?? dotIdx}
              type="button"
              role="tab"
              aria-selected={activeIndex === dotIdx}
              aria-label={`Jump to ${item.label || `slide ${dotIdx + 1}`}`}
              className={activeIndex === dotIdx ? 'carousel-dot active' : 'carousel-dot'}
              onClick={() => jumpToIndex(dotIdx)}
            />
          ))}
          <span className="carousel-live-status">
            {isPaused ? 'Paused' : 'Continuous glide →'}
          </span>
        </div>
        {footerNote ? <p className="visitor-note">{footerNote}</p> : null}
      </div>
    </div>
  )
}
