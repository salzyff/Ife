import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { money } from '../data/products'
import { useStore } from '../store/StoreContext'
import SmartImage from '../components/SmartImage'
import Reveal from '../components/Reveal'
import { ArrowRight, Check, Close, Shield, Truck } from '../components/Icons'

const EMPTY_FORM = {
  email: '',
  firstName: '',
  lastName: '',
  address: '',
  apartment: '',
  city: '',
  state: 'Lagos',
  country: 'Nigeria',
  phone: '',
  cardName: '',
  cardNumber: '',
  expiry: '',
  cvc: '',
}

const COUNTRIES = ['Nigeria', 'Ghana', 'Kenya', 'South Africa', 'United Kingdom', 'United States', 'Canada']

const STATES = [
  'Lagos',
  'Abuja (FCT)',
  'Ogun',
  'Oyo',
  'Osun',
  'Ondo',
  'Ekiti',
  'Kwara',
  'Kano',
  'Kaduna',
  'Rivers',
  'Enugu',
  'Anambra',
  'Delta',
  'Edo',
  'Plateau',
  'Cross River',
  'Akwa Ibom',
  'Other',
]

export default function Checkout() {
  const { lines, subtotal, shipping, clearCart } = useStore()
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [promo, setPromo] = useState('')
  const [promoState, setPromoState] = useState({ applied: false, message: '' })
  const [placed, setPlaced] = useState(null)

  const discountRate = promoState.applied ? 0.1 : 0
  const discount = Math.round(subtotal * discountRate)
  const taxable = subtotal - discount
  const tax = Math.round(taxable * 0.075)
  const total = taxable + shipping + tax

  const orderNumber = useMemo(
    () => `ILE-${Math.floor(100000 + Math.random() * 900000)}`,
    []
  )

  const update = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[field]
        return next
      })
    }
  }

  const formatCard = (value) =>
    value
      .replace(/\D/g, '')
      .slice(0, 16)
      .replace(/(.{4})/g, '$1 ')
      .trim()

  const formatExpiry = (value) => {
    const digits = value.replace(/\D/g, '').slice(0, 4)
    if (digits.length <= 2) return digits
    return `${digits.slice(0, 2)}/${digits.slice(2)}`
  }

  const validate = () => {
    const next = {}
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      next.email = 'Enter a valid email address.'
    }
    if (!form.firstName.trim()) next.firstName = 'Required.'
    if (!form.lastName.trim()) next.lastName = 'Required.'
    if (!form.address.trim()) next.address = 'Enter your street address.'
    if (!form.city.trim()) next.city = 'Required.'
    if (!form.cardName.trim()) next.cardName = 'Name on card is required.'
    if (form.cardNumber.replace(/\s/g, '').length < 15) {
      next.cardNumber = 'Enter a valid card number.'
    }
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(form.expiry)) {
      next.expiry = 'Use MM/YY.'
    }
    if (!/^\d{3,4}$/.test(form.cvc)) next.cvc = '3–4 digits.'
    return next
  }

  const applyPromo = (event) => {
    event.preventDefault()
    const code = promo.trim().toUpperCase()
    if (!code) return
    if (code === 'ILE10') {
      setPromoState({ applied: true, message: 'ILE10 applied — 10% off your pieces.' })
    } else {
      setPromoState({ applied: false, message: 'That code isn’t recognised. Try ILE10.' })
    }
  }

  const placeOrder = (event) => {
    event.preventDefault()
    if (lines.length === 0) return
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length > 0) {
      const first = Object.keys(next)[0]
      document.getElementById(`field-${first}`)?.focus()
      document.getElementById(`field-${first}`)?.scrollIntoView({ block: 'center', behavior: 'smooth' })
      return
    }

    const snapshot = {
      number: orderNumber,
      email: form.email,
      name: `${form.firstName} ${form.lastName}`,
      address: `${form.address}${form.apartment ? `, ${form.apartment}` : ''}, ${form.city}, ${form.state}, ${form.country}`,
      items: lines.map((line) => ({
        key: line.key,
        name: line.product.name,
        finish: line.finish,
        qty: line.qty,
        total: line.total,
        image: line.product.images[0],
      })),
      subtotal,
      discount,
      shipping,
      tax,
      total,
    }

    setPlaced(snapshot)
    clearCart()
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  if (placed) {
    return (
      <div className="checkout-confirmation container">
        <Reveal className="checkout-confirmation__head">
          <span className="checkout-confirmation__icon">
            <Check size={26} />
          </span>
          <p className="eyebrow">
            <span className="eyebrow__line" aria-hidden="true" />
            Order confirmed
          </p>
          <h1>
            Thank you, <em>{placed.name.split(' ')[0]}.</em>
          </h1>
          <p className="checkout-confirmation__lede">
            Your order <strong>{placed.number}</strong> is with our studio in Ikoyi. A confirmation
            is on its way to <strong>{placed.email}</strong> — we’ll write again when your pieces
            leave the workshop.
          </p>
        </Reveal>

        <div className="checkout-confirmation__grid">
          <Reveal className="order-card">
            <h2>Your pieces</h2>
            <ul>
              {placed.items.map((item) => (
                <li key={item.key}>
                  <SmartImage src={item.image} alt={item.name} ratio="1 / 1" />
                  <div>
                    <strong>{item.name}</strong>
                    <span>
                      {item.finish} · Qty {item.qty}
                    </span>
                  </div>
                  <span>{money(item.total)}</span>
                </li>
              ))}
            </ul>
            <div className="order-card__totals">
              <div>
                <span>Subtotal</span>
                <span>{money(placed.subtotal)}</span>
              </div>
              {placed.discount > 0 && (
                <div>
                  <span>Discount</span>
                  <span>−{money(placed.discount)}</span>
                </div>
              )}
              <div>
                <span>Delivery</span>
                <span>{placed.shipping === 0 ? 'Complimentary' : money(placed.shipping)}</span>
              </div>
              <div>
                <span>VAT (7.5%)</span>
                <span>{money(placed.tax)}</span>
              </div>
              <div className="order-card__grand">
                <span>Total</span>
                <span>{money(placed.total)}</span>
              </div>
            </div>
          </Reveal>

          <Reveal className="checkout-confirmation__side" delay={100}>
            <div className="confirmation-block">
              <h3>Delivering to</h3>
              <p>{placed.name}</p>
              <p>{placed.address}</p>
            </div>
            <div className="confirmation-block">
              <h3>What happens next</h3>
              <ol>
                <li>We confirm your finishes with the workshop.</li>
                <li>Your piece is made, checked and wrapped by hand.</li>
                <li>You receive tracking — and a note from the maker.</li>
              </ol>
            </div>
            <Link to="/shop" className="btn btn--dark btn--full">
              <span>Continue exploring</span>
              <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </div>
    )
  }

  if (lines.length === 0) {
    return (
      <div className="empty-page container">
        <p className="eyebrow eyebrow--plain">Checkout</p>
        <h1>
          Your bag is <em>empty.</em>
        </h1>
        <p>There’s nothing to check out just yet. The collection is a good place to begin.</p>
        <Link to="/shop" className="btn btn--dark">
          <span>Explore the collection</span>
          <ArrowRight size={16} />
        </Link>
      </div>
    )
  }

  return (
    <div className="checkout container">
      <div className="checkout__head">
        <p className="eyebrow eyebrow--plain">Checkout</p>
        <h1>
          Almost <em>yours.</em>
        </h1>
        <p className="checkout__secure">
          <Shield size={14} /> Secure checkout — this is a demo store, no payment is taken.
        </p>
      </div>

      <form className="checkout__grid" onSubmit={placeOrder} noValidate>
        <div className="checkout__form">
          <section className="checkout-step">
            <header>
              <span>01</span>
              <h2>Contact</h2>
            </header>
            <div className="form-grid">
              <div className={`field ${errors.email ? 'has-error' : ''}`.trim()}>
                <label htmlFor="field-email">Email address</label>
                <input
                  id="field-email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => update('email', e.target.value)}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email && <span className="field__error">{errors.email}</span>}
              </div>
              <div className="field">
                <label htmlFor="field-phone">Phone <span>(optional)</span></label>
                <input
                  id="field-phone"
                  type="tel"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={(e) => update('phone', e.target.value)}
                  placeholder="+234 801 234 5678"
                />
              </div>
            </div>
          </section>

          <section className="checkout-step">
            <header>
              <span>02</span>
              <h2>Delivery</h2>
            </header>
            <div className="form-grid">
              <div className={`field ${errors.firstName ? 'has-error' : ''}`.trim()}>
                <label htmlFor="field-firstName">First name</label>
                <input
                  id="field-firstName"
                  autoComplete="given-name"
                  value={form.firstName}
                  onChange={(e) => update('firstName', e.target.value)}
                  aria-invalid={Boolean(errors.firstName)}
                />
                {errors.firstName && <span className="field__error">{errors.firstName}</span>}
              </div>
              <div className={`field ${errors.lastName ? 'has-error' : ''}`.trim()}>
                <label htmlFor="field-lastName">Last name</label>
                <input
                  id="field-lastName"
                  autoComplete="family-name"
                  value={form.lastName}
                  onChange={(e) => update('lastName', e.target.value)}
                  aria-invalid={Boolean(errors.lastName)}
                />
                {errors.lastName && <span className="field__error">{errors.lastName}</span>}
              </div>
              <div className={`field field--wide ${errors.address ? 'has-error' : ''}`.trim()}>
                <label htmlFor="field-address">Street address</label>
                <input
                  id="field-address"
                  autoComplete="address-line1"
                  value={form.address}
                  onChange={(e) => update('address', e.target.value)}
                  aria-invalid={Boolean(errors.address)}
                />
                {errors.address && <span className="field__error">{errors.address}</span>}
              </div>
              <div className="field field--wide">
                <label htmlFor="field-apartment">Apartment, suite <span>(optional)</span></label>
                <input
                  id="field-apartment"
                  autoComplete="address-line2"
                  value={form.apartment}
                  onChange={(e) => update('apartment', e.target.value)}
                />
              </div>
              <div className={`field ${errors.city ? 'has-error' : ''}`.trim()}>
                <label htmlFor="field-city">City</label>
                <input
                  id="field-city"
                  autoComplete="address-level2"
                  value={form.city}
                  onChange={(e) => update('city', e.target.value)}
                  aria-invalid={Boolean(errors.city)}
                />
                {errors.city && <span className="field__error">{errors.city}</span>}
              </div>
              <div className="field">
                <label htmlFor="field-state">State</label>
                <div className="select-wrap select-wrap--field">
                  <select
                    id="field-state"
                    autoComplete="address-level1"
                    value={form.state}
                    onChange={(e) => update('state', e.target.value)}
                  >
                    {STATES.map((state) => (
                      <option key={state}>{state}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="field field--wide">
                <label htmlFor="field-country">Country</label>
                <div className="select-wrap select-wrap--field">
                  <select
                    id="field-country"
                    autoComplete="country-name"
                    value={form.country}
                    onChange={(e) => update('country', e.target.value)}
                  >
                    {COUNTRIES.map((country) => (
                      <option key={country}>{country}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </section>

          <section className="checkout-step">
            <header>
              <span>03</span>
              <h2>Payment</h2>
              <em className="checkout-step__hint">Demo only</em>
            </header>
            <div className="form-grid">
              <div className={`field field--wide ${errors.cardName ? 'has-error' : ''}`.trim()}>
                <label htmlFor="field-cardName">Name on card</label>
                <input
                  id="field-cardName"
                  autoComplete="cc-name"
                  value={form.cardName}
                  onChange={(e) => update('cardName', e.target.value)}
                  aria-invalid={Boolean(errors.cardName)}
                />
                {errors.cardName && <span className="field__error">{errors.cardName}</span>}
              </div>
              <div className={`field field--wide ${errors.cardNumber ? 'has-error' : ''}`.trim()}>
                <label htmlFor="field-cardNumber">Card number</label>
                <input
                  id="field-cardNumber"
                  inputMode="numeric"
                  autoComplete="cc-number"
                  value={form.cardNumber}
                  onChange={(e) => update('cardNumber', formatCard(e.target.value))}
                  placeholder="4242 4242 4242 4242"
                  aria-invalid={Boolean(errors.cardNumber)}
                />
                {errors.cardNumber && <span className="field__error">{errors.cardNumber}</span>}
              </div>
              <div className={`field ${errors.expiry ? 'has-error' : ''}`.trim()}>
                <label htmlFor="field-expiry">Expiry</label>
                <input
                  id="field-expiry"
                  inputMode="numeric"
                  autoComplete="cc-exp"
                  value={form.expiry}
                  onChange={(e) => update('expiry', formatExpiry(e.target.value))}
                  placeholder="MM/YY"
                  aria-invalid={Boolean(errors.expiry)}
                />
                {errors.expiry && <span className="field__error">{errors.expiry}</span>}
              </div>
              <div className={`field ${errors.cvc ? 'has-error' : ''}`.trim()}>
                <label htmlFor="field-cvc">CVC</label>
                <input
                  id="field-cvc"
                  inputMode="numeric"
                  autoComplete="cc-csc"
                  value={form.cvc}
                  onChange={(e) => update('cvc', e.target.value.replace(/\D/g, '').slice(0, 4))}
                  placeholder="123"
                  aria-invalid={Boolean(errors.cvc)}
                />
                {errors.cvc && <span className="field__error">{errors.cvc}</span>}
              </div>
            </div>
            <p className="checkout-step__note">
              <Shield size={14} /> Card, bank transfer or USSD — handled by Paystack. No payment
              is taken in this demonstration.
            </p>
          </section>
        </div>

        <aside className="checkout__summary">
          <div className="summary-card">
            <h2>
              Your order <span>({lines.reduce((sum, line) => sum + line.qty, 0)})</span>
            </h2>

            <ul className="summary-lines">
              {lines.map((line) => (
                <li key={line.key}>
                  <SmartImage src={line.product.images[0]} alt={line.product.name} ratio="1 / 1" />
                  <div>
                    <strong>{line.product.name}</strong>
                    <span>
                      {line.finish} · Qty {line.qty}
                    </span>
                  </div>
                  <span>{money(line.total)}</span>
                </li>
              ))}
            </ul>

            <div className="promo">
              {promoState.applied ? (
                <div className="promo__applied">
                  <span>
                    <Check size={14} /> {promoState.message}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setPromoState({ applied: false, message: '' })
                      setPromo('')
                    }}
                    aria-label="Remove discount code"
                  >
                    <Close size={14} />
                  </button>
                </div>
              ) : (
                <>
                  <label htmlFor="promo" className="visually-hidden">
                    Discount code
                  </label>
                  <input
                    id="promo"
                    value={promo}
                    onChange={(e) => {
                      setPromo(e.target.value)
                      if (promoState.message) setPromoState({ applied: false, message: '' })
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault()
                        applyPromo(e)
                      }
                    }}
                    placeholder="Discount code"
                  />
                  <button type="button" onClick={applyPromo}>
                    Apply
                  </button>
                </>
              )}
            </div>
            {!promoState.applied && promoState.message && (
              <p className="promo__error" role="alert">
                {promoState.message}
              </p>
            )}
            {!promoState.message && <p className="promo__hint">Try code ILE10</p>}

            <div className="summary-totals">
              <div>
                <span>Subtotal</span>
                <span>{money(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="summary-totals__discount">
                  <span>Discount (10%)</span>
                  <span>−{money(discount)}</span>
                </div>
              )}
              <div>
                <span>Delivery</span>
                <span>{shipping === 0 ? 'Complimentary' : money(shipping)}</span>
              </div>
              <div>
                <span>VAT (7.5%)</span>
                <span>{money(tax)}</span>
              </div>
              <div className="summary-totals__grand">
                <span>Total</span>
                <span>{money(total)}</span>
              </div>
            </div>

            <button type="submit" className="btn btn--dark btn--full">
              <span>Place order — {money(total)}</span>
              <ArrowRight size={16} />
            </button>

            <ul className="summary-trust">
              <li>
                <Truck size={15} /> Delivered by our own team in Lagos
              </li>
              <li>
                <Shield size={15} /> 30-day returns, collected nationwide
              </li>
            </ul>
          </div>
        </aside>
      </form>
    </div>
  )
}
