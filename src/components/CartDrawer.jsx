import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { FREE_SHIPPING_THRESHOLD, useStore } from '../store/StoreContext'
import { money } from '../data/products'
import SmartImage from './SmartImage'
import QuantityStepper from './Controls'
import { ArrowRight, Bag, Check, Close, Trash, Truck } from './Icons'

export default function CartDrawer() {
  const {
    cartOpen,
    setCartOpen,
    lines,
    count,
    subtotal,
    shipping,
    closeAll,
    setQty,
    removeItem,
  } = useStore()
  const closeRef = useRef(null)
  const panelRef = useRef(null)

  useEffect(() => {
    if (!cartOpen) return
    const timer = window.setTimeout(() => closeRef.current?.focus(), 320)
    return () => window.clearTimeout(timer)
  }, [cartOpen])

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal)
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)

  return (
    <div className={`drawer-layer ${cartOpen ? 'is-open' : ''}`.trim()} aria-hidden={!cartOpen}>
      <button
        type="button"
        className="drawer-backdrop"
        onClick={() => setCartOpen(false)}
        aria-label="Close bag"
        tabIndex={cartOpen ? 0 : -1}
      />

      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
        ref={panelRef}
      >
        <header className="cart-drawer__head">
          <div className="cart-drawer__title">
            <span className="eyebrow eyebrow--plain">Your bag</span>
            <h2>
              {count} {count === 1 ? 'piece' : 'pieces'}
            </h2>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={() => setCartOpen(false)}
            aria-label="Close bag"
            ref={closeRef}
          >
            <Close size={22} />
          </button>
        </header>

        {lines.length === 0 ? (
          <div className="cart-drawer__empty">
            <span className="cart-drawer__empty-icon">
              <Bag size={26} />
            </span>
            <h3>
              Your bag is <em>quiet.</em>
            </h3>
            <p>Considered pieces, ready when you are. Start with something that lasts.</p>
            <Link to="/shop" className="btn btn--dark" onClick={closeAll}>
              <span>Explore the collection</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <>
            <div className="cart-drawer__shipping">
              <p>
                {remaining > 0 ? (
                  <>
                    <Truck size={15} /> You’re <strong>{money(remaining)}</strong> away from
                    complimentary delivery
                  </>
                ) : (
                  <>
                    <Check size={15} /> Complimentary delivery unlocked
                  </>
                )}
              </p>
              <div className="cart-drawer__bar" aria-hidden="true">
                <span style={{ width: `${progress}%` }} />
              </div>
            </div>

            <ul className="cart-lines">
              {lines.map((line) => (
                <li className="cart-line" key={line.key}>
                  <Link
                    to={`/product/${line.product.slug}`}
                    className="cart-line__media"
                    onClick={closeAll}
                    aria-label={`View ${line.product.name}`}
                  >
                    <SmartImage src={line.product.images[0]} alt={line.product.name} ratio="4 / 5" />
                  </Link>

                  <div className="cart-line__body">
                    <div className="cart-line__top">
                      <div>
                        <h3>
                          <Link to={`/product/${line.product.slug}`} onClick={closeAll}>
                            {line.product.name}
                          </Link>
                        </h3>
                        <p className="cart-line__finish">{line.finish}</p>
                      </div>
                      <span className="cart-line__price">{money(line.total)}</span>
                    </div>

                    <div className="cart-line__bottom">
                      <QuantityStepper
                        value={line.qty}
                        onChange={(qty) => setQty(line.key, qty)}
                        label={`Quantity for ${line.product.name}`}
                      />
                      <button
                        type="button"
                        className="cart-line__remove"
                        onClick={() => removeItem(line.key)}
                        aria-label={`Remove ${line.product.name} from bag`}
                      >
                        <Trash size={15} />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="cart-drawer__foot">
              <div className="cart-drawer__row">
                <span>Subtotal</span>
                <span>{money(subtotal)}</span>
              </div>
              <div className="cart-drawer__row cart-drawer__row--muted">
                <span>Delivery</span>
                <span>{shipping === 0 ? 'Complimentary' : money(shipping)}</span>
              </div>
              <p className="cart-drawer__note">VAT and delivery calculated at checkout.</p>

              <Link to="/checkout" className="btn btn--dark btn--full" onClick={() => setCartOpen(false)}>
                <span>Continue to checkout</span>
                <ArrowRight size={16} />
              </Link>

              <button
                type="button"
                className="cart-drawer__continue"
                onClick={() => setCartOpen(false)}
              >
                Continue shopping
              </button>

              <p className="cart-drawer__secure">Secure checkout · Visa · Mastercard · Verve · Transfer</p>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
