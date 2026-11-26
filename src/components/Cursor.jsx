import { useEffect, useRef } from 'react'

/**
 * A two-part cursor: a crisp dot and a trailing ring that grows over links,
 * images and anything marked with data-cursor. Fine pointers only.
 */
export default function Cursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduced) return

    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    document.documentElement.classList.add('has-custom-cursor')

    const pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const ringPos = { ...pointer }
    let frame
    let visible = false

    const render = () => {
      ringPos.x += (pointer.x - ringPos.x) * 0.16
      ringPos.y += (pointer.y - ringPos.y) * 0.16
      dot.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0) translate(-50%, -50%)`
      ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%)`
      frame = requestAnimationFrame(render)
    }

    const onMove = (event) => {
      pointer.x = event.clientX
      pointer.y = event.clientY
      if (!visible) {
        visible = true
        dot.classList.add('is-visible')
        ring.classList.add('is-visible')
      }
      const target = event.target.closest?.('a, button, [data-cursor], input, textarea, select')
      const mode = event.target.closest?.('[data-cursor]')?.dataset.cursor
      ring.classList.toggle('is-hovering', Boolean(target))
      ring.classList.toggle('is-view', mode === 'view')
      dot.classList.toggle('is-hovering', Boolean(target))
    }

    const onLeave = () => {
      visible = false
      dot.classList.remove('is-visible')
      ring.classList.remove('is-visible')
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    frame = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      document.documentElement.classList.remove('has-custom-cursor')
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true">
        <span className="cursor-ring__label">View</span>
      </div>
    </>
  )
}
