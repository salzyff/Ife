import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProduct, money, products } from '../data/products'
import { useStore } from '../store/StoreContext'
import SmartImage from '../components/SmartImage'
import ProductCard from '../components/ProductCard'
import Reveal from '../components/Reveal'
import QuantityStepper, { Accordion } from '../components/Controls'
import NotFound from './NotFound'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Heart,
  Leaf,
  Star,
  Truck,
} from '../components/Icons'

export default function Product() {
  const { slug } = useParams()
  const product = getProduct(slug)
  const { addItem, toggleWishlist, wishlist, openCart } = useStore()

  const [active, setActive] = useState(0)
  const [finish, setFinish] = useState('')
  const [qty, setQty] = useState(1)

  useEffect(() => {
    setActive(0)
    setQty(1)
    setFinish(product?.finishes?.[0]?.name || '')
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [slug, product])

  const related = useMemo(() => {
    if (!product) return []
    const sameCategory = products.filter(
      (item) => item.category === product.category && item.id !== product.id
    )
    const others = products.filter(
      (item) => item.category !== product.category && item.id !== product.id
    )
    return [...sameCategory, ...others].slice(0, 3)
  }, [product])

  if (!product) return <NotFound />

  const saved = wishlist.includes(product.id)
  const images = product.images

  const handleAdd = () => {
    addItem(product, qty, finish)
    openCart()
  }

  return (
    <div className="product-page">
      <nav className="breadcrumb container" aria-label="Breadcrumb">
        <Link to="/shop">Shop</Link>
        <span aria-hidden="true">/</span>
        <Link to={`/shop?category=${product.category}`}>{product.category}</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{product.name}</span>
      </nav>

      <div className="container product-layout">
        <div className="product-gallery">
          <div className="product-gallery__thumbs" role="tablist" aria-label="Product images">
            {images.map((image, i) => (
              <button
                key={image}
                type="button"
                role="tab"
                aria-selected={active === i}
                aria-label={`View image ${i + 1}`}
                className={`product-gallery__thumb ${active === i ? 'is-active' : ''}`.trim()}
                onClick={() => setActive(i)}
              >
                <SmartImage src={image} alt="" ratio="1 / 1" />
              </button>
            ))}
          </div>

          <div className="product-gallery__main">
            <SmartImage
              key={images[active]}
              src={images[active]}
              alt={`${product.name} — view ${active + 1}`}
              ratio="4 / 5"
              priority
              className="product-gallery__image"
            />
            {product.tag && <span className="product-gallery__tag">{product.tag}</span>}
            <span className="product-gallery__counter">
              0{active + 1} <span>/ 0{images.length}</span>
            </span>
          </div>
        </div>

        <div className="product-info">
          <div className="product-info__inner">
            <p className="eyebrow">
              <span className="eyebrow__line" aria-hidden="true" />
              {product.category} — {product.finish}
            </p>

            <h1 className="product-title">{product.name}</h1>

            <div className="product-info__meta">
              <span className="product-price">{money(product.price)}</span>
              <span className="product-rating">
                <span className="product-rating__stars" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} size={12} filled={i < Math.round(product.rating)} />
                  ))}
                </span>
                <span>
                  {product.rating.toFixed(1)} <span aria-hidden="true">·</span> {product.reviews}{' '}
                  reviews
                </span>
              </span>
            </div>

            <p className="product-blurb">{product.description}</p>

            <div className="product-option">
              <div className="product-option__head">
                <span className="product-option__label">Finish</span>
                <span className="product-option__value">{finish}</span>
              </div>
              <div className="swatches" role="group" aria-label="Choose a finish">
                {product.finishes.map((option) => (
                  <button
                    key={option.name}
                    type="button"
                    className={`swatch ${finish === option.name ? 'is-active' : ''}`.trim()}
                    onClick={() => setFinish(option.name)}
                    aria-pressed={finish === option.name}
                    title={option.name}
                  >
                    <span style={{ background: option.hex }} />
                    <span className="visually-hidden">{option.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="product-buy">
              <QuantityStepper value={qty} onChange={setQty} label="Quantity" />
              <button type="button" className="btn btn--dark btn--grow" onClick={handleAdd}>
                <span>Add to bag — {money(product.price * qty)}</span>
                <ArrowRight size={16} />
              </button>
              <button
                type="button"
                className={`save-btn ${saved ? 'is-saved' : ''}`.trim()}
                onClick={() => toggleWishlist(product)}
                aria-pressed={saved}
                aria-label={saved ? 'Remove from saved pieces' : 'Save this piece'}
              >
                <Heart size={19} filled={saved} />
              </button>
            </div>

            <ul className="product-assurances">
              <li>
                <Check size={14} /> Made to order — ships in 2–6 weeks
              </li>
              <li>
                <Truck size={15} /> Complimentary delivery over ₦2,000,000
              </li>
              <li>
                <Leaf size={15} /> Natural materials, traceable to source
              </li>
            </ul>

            <Accordion
              items={[
                {
                  title: 'Details & materials',
                  content: (
                    <ul className="detail-list">
                      {product.details.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>
                  ),
                },
                {
                  title: 'Dimensions & care',
                  content: (
                    <div className="detail-block">
                      <p>
                        <strong>Dimensions</strong> {product.dimensions}
                      </p>
                      <p>
                        <strong>Care</strong> {product.care}
                      </p>
                    </div>
                  ),
                },
                {
                  title: 'Delivery & returns',
                  content: (
                    <div className="detail-block">
                      <p>
                        Made to order pieces ship in 2–6 weeks. You’ll receive a note with
                        tracking as soon as your piece leaves the workshop.
                      </p>
                      <p>
                        Returns are accepted within 30 days in original condition. We’ll collect
                        from your door anywhere in Nigeria.
                      </p>
                    </div>
                  ),
                },
              ]}
            />

            <div className="product-info__note">
              <p className="eyebrow eyebrow--plain">Need a hand?</p>
              <p>
                Our studio team can advise on finishes, fabrics and proportions.{' '}
                <a href="mailto:studio@ile.example">Write to us</a> or call +234 901 234 5678.
              </p>
            </div>
          </div>
        </div>
      </div>

      <section className="section product-related">
        <div className="container">
          <Reveal className="section-head">
            <div>
              <p className="eyebrow">
                <span className="eyebrow__line" aria-hidden="true" />
                Complete the room
              </p>
              <h2 className="section-title">
                You may also <em>love</em>
              </h2>
            </div>
            <Link to={`/shop?category=${product.category}`} className="link-arrow">
              All {product.category.toLowerCase()} <ArrowUpRight size={15} />
            </Link>
          </Reveal>

          <div className="product-grid product-grid--three">
            {related.map((item, i) => (
              <ProductCard key={item.id} product={item} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="product-quote">
        <div className="container">
          <Reveal>
            <p className="eyebrow eyebrow--light">From the studio</p>
            <p className="product-quote__text">
              “{product.blurb.replace(/\.$/, '')} — a piece to keep, and to hand on.”
            </p>
            <p className="product-quote__by">Ilé design studio, Lagos</p>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
