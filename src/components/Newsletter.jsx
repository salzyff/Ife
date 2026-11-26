import { useState } from 'react'
import { ArrowRight, Check } from './Icons'

export default function Newsletter({ variant = 'band' }) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  const submit = (event) => {
    event.preventDefault()
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())
    if (!valid) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    setStatus('success')
  }

  return (
    <section className={`newsletter newsletter--${variant}`.trim()} aria-labelledby="newsletter-title">
      <div className={`newsletter__inner ${variant === 'band' ? 'container' : ''}`}>
        <div className="newsletter__copy">
          <p className="eyebrow">
            <span className="eyebrow__line" aria-hidden="true" />
            The Ilé Letter
          </p>
          <h2 id="newsletter-title" className="newsletter__title">
            Letters from <em>the studio</em>
          </h2>
          <p className="newsletter__text">
            New collections, material stories and the occasional invitation from Lagos — sent no
            more than once a month. No noise, ever.
          </p>
        </div>

        {status === 'success' ? (
          <div className="newsletter__success" role="status">
            <span className="newsletter__success-icon">
              <Check size={18} />
            </span>
            <div>
              <strong>You’re on the list.</strong>
              <p>Look out for a note from us soon — until then, take your time.</p>
            </div>
          </div>
        ) : (
          <form className="newsletter__form" onSubmit={submit} noValidate>
            <div className={`newsletter__field ${error ? 'has-error' : ''}`.trim()}>
              <label htmlFor={`newsletter-email-${variant}`} className="visually-hidden">
                Email address
              </label>
              <input
                id={`newsletter-email-${variant}`}
                type="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value)
                  if (error) setError('')
                }}
                placeholder="Your email address"
                autoComplete="email"
                aria-invalid={Boolean(error)}
                aria-describedby={error ? `newsletter-error-${variant}` : undefined}
              />
              <button type="submit" className="newsletter__submit" aria-label="Subscribe">
                <span>Subscribe</span>
                <ArrowRight size={18} />
              </button>
            </div>
            {error ? (
              <p className="newsletter__error" id={`newsletter-error-${variant}`} role="alert">
                {error}
              </p>
            ) : (
              <p className="newsletter__fine">By subscribing you agree to our privacy policy.</p>
            )}
          </form>
        )}
      </div>
    </section>
  )
}
