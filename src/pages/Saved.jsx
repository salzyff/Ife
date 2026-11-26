import { Link } from 'react-router-dom'
import { products } from '../data/products'
import { useStore } from '../store/StoreContext'
import ProductCard from '../components/ProductCard'
import Reveal from '../components/Reveal'
import { ArrowRight, Heart } from '../components/Icons'

export default function Saved() {
  const { wishlist } = useStore()
  const saved = products.filter((product) => wishlist.includes(product.id))

  return (
    <div className="saved-page container">
      <section className="page-hero page-hero--compact">
        <Reveal>
          <p className="eyebrow">
            <span className="eyebrow__line" aria-hidden="true" />
            Kept for later
          </p>
          <h1 className="page-title">
            Saved <em>pieces.</em>
          </h1>
        </Reveal>
        <Reveal className="page-hero__aside" delay={100}>
          <p>
            A place for the pieces you keep returning to. We’ll hold them here — though we can’t
            promise they’ll wait forever.
          </p>
        </Reveal>
      </section>

      {saved.length === 0 ? (
        <div className="empty-page empty-page--inline">
          <span className="empty-page__icon">
            <Heart size={26} />
          </span>
          <h2>
            Nothing saved <em>yet.</em>
          </h2>
          <p>
            Tap the heart on any piece to keep it here. Think of it as a quiet shelf of
            possibilities.
          </p>
          <Link to="/shop" className="btn btn--dark">
            <span>Explore the collection</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      ) : (
        <div className="product-grid product-grid--three saved-grid">
          {saved.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      )}
    </div>
  )
}
