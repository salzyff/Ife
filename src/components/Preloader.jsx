import { useEffect, useState } from 'react'

export default function Preloader({ onDone }) {
  const [count, setCount] = useState(0)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    document.documentElement.classList.add('is-preloading')
    return () => document.documentElement.classList.remove('is-preloading')
  }, [])

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const duration = reduced ? 220 : 1500
    const start = performance.now()
    let frame

    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 2)
      setCount(Math.round(eased * 100))
      if (t < 1) {
        frame = requestAnimationFrame(tick)
      } else {
        setLeaving(true)
        window.setTimeout(onDone, reduced ? 60 : 820)
      }
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [onDone])

  return (
    <div className={`preloader ${leaving ? 'is-leaving' : ''}`.trim()} aria-hidden="true">
      <div className="preloader__top">
        <span className="preloader__brand">ILÉ</span>
        <span className="preloader__tag">Objects of quiet intention</span>
      </div>

      <div className="preloader__center">
        <div className="preloader__word">
          <span>Ilé</span>
          <span className="italic">means home.</span>
        </div>
      </div>

      <div className="preloader__bottom">
        <span className="preloader__meta">Lagos, Nigeria — Est. 2014</span>
        <span className="preloader__count">{String(count).padStart(3, '0')}</span>
      </div>

      <div className="preloader__bar">
        <span style={{ transform: `scaleX(${count / 100})` }} />
      </div>
    </div>
  )
}
