export default function Marquee({ children, speed = 38, reverse = false, className = '' }) {
  return (
    <div
      className={`marquee ${className}`.trim()}
      style={{ '--marquee-duration': `${speed}s` }}
      aria-hidden="true"
    >
      <div className={`marquee__track ${reverse ? 'is-reverse' : ''}`}>
        <div className="marquee__group">
          <span className="marquee__set">{children}</span>
          <span className="marquee__set">{children}</span>
        </div>
        <div className="marquee__group">
          <span className="marquee__set">{children}</span>
          <span className="marquee__set">{children}</span>
        </div>
      </div>
    </div>
  )
}
