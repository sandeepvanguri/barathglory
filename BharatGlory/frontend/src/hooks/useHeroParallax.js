import { useEffect, useRef } from 'react'

export function useHeroParallax() {
  const visualRef = useRef(null)
  const contentRef = useRef(null)
  const noteRef = useRef(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion || window.innerWidth <= 800) {
      return undefined
    }

    let frameId = null

    const handlePointerMove = (event) => {
      if (frameId !== null) {
        cancelAnimationFrame(frameId)
      }

      const x = event.clientX / window.innerWidth - 0.5
      const y = event.clientY / window.innerHeight - 0.5

      frameId = requestAnimationFrame(() => {
        if (visualRef.current) {
          visualRef.current.style.transform = `scale(1.055) translate(${x * -18}px, ${y * -12}px)`
        }
        if (contentRef.current) {
          contentRef.current.style.transform = `translate3d(${x * 8}px, ${y * 5}px, 0)`
        }
        if (noteRef.current) {
          noteRef.current.style.transform = `rotate(${-3 + x * 3}deg) translate3d(${x * 10}px, ${y * 8}px, 0)`
        }
      })
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      if (frameId !== null) {
        cancelAnimationFrame(frameId)
      }
    }
  }, [])

  return { visualRef, contentRef, noteRef }
}
