import { useState } from 'react'

/**
 * Image with a warm placeholder, soft fade-in and graceful failure state.
 */
export default function SmartImage({
  src,
  alt,
  className = '',
  ratio,
  priority = false,
  sizes,
  objectPosition,
}) {
  const [status, setStatus] = useState('loading')

  return (
    <div
      className={`smart-img ${status === 'loaded' ? 'is-loaded' : ''} ${
        status === 'error' ? 'is-error' : ''
      } ${className}`.trim()}
      style={{ aspectRatio: ratio, ...(objectPosition ? { '--pos': objectPosition } : {}) }}
    >
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        sizes={sizes}
        onLoad={() => setStatus('loaded')}
        onError={() => setStatus('error')}
      />
      <span className="smart-img__fallback" aria-hidden="true">
        <span>A</span>
      </span>
    </div>
  )
}
