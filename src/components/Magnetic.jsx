import { useRef } from 'react'

/**
 * A subtle magnetic hover: the element leans toward the cursor.
 * Disabled for touch and reduced-motion users.
 */
export default function Magnetic({ children, strength = 14, className = '', as: Tag = 'span' }) {
  const ref = useRef(null)

  const handleMove = (event) => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches) return
    const rect = el.getBoundingClientRect()
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * strength * 2
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * strength * 2
    el.style.transition = 'transform .18s ease-out'
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`
  }

  const handleLeave = () => {
    const el = ref.current
    if (!el) return
    el.style.transition = 'transform .7s cubic-bezier(.22,1,.36,1)'
    el.style.transform = 'translate3d(0,0,0)'
  }

  return (
    <Tag
      ref={ref}
      className={`magnetic ${className}`.trim()}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      {children}
    </Tag>
  )
}
