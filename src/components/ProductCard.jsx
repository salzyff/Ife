import { Link } from 'react-router-dom'
import { useStore } from '../store/StoreContext'
import { money } from '../data/products'
import SmartImage from './SmartImage'
import Reveal from './Reveal'
import { Heart, Plus } from './Icons'

export default function ProductCard({ product, index = 0, compact = false }) {
  const { addItem, toggleWishlist, wishlist } = useStore()
  const saved = wishlist.includes(product.id)

  return (
    <Reveal as="article" className={`product-card ${compact ? 'product-card--compact' : ''}`.trim()} delay={Math.min(index * 70, 280)} y={30}>
      <div className="product-card__media">
        <Link
          to={`/product/${product.slug}`}
          className="product-card__link"
          aria-label={`View ${product.name}`}
          data-cursor="view"
        >
          <SmartImage
            src={product.images[0]}
            alt={`${product.name} in ${product.finish}`}
            ratio="4 / 5"
            sizes="(max-width: 700px) 50vw, 25vw"
          />
          <SmartImage
            className="product-card__alt"
            src={product.images[1]}
            alt=""
            ratio="4 / 5"
            sizes="(max-width: 700px) 50vw, 25vw"
          />
          {product.tag && <span className="product-card__tag">{product.tag}</span>}
        </Link>

        <button
          type="button"
          className={`product-card__wish ${saved ? 'is-saved' : ''}`.trim()}
          onClick={() => toggleWishlist(product)}
          aria-label={saved ? `Remove ${product.name} from saved pieces` : `Save ${product.name}`}
          aria-pressed={saved}
        >
          <Heart size={16} filled={saved} />
        </button>

        <button
          type="button"
          className="product-card__add"
          onClick={() => addItem(product, 1)}
        >
          <Plus size={14} />
          <span>Add to bag</span>
        </button>
      </div>

      <div className="product-card__meta">
        <div className="product-card__titles">
          <h3>
            <Link to={`/product/${product.slug}`}>{product.name}</Link>
          </h3>
          <p>{product.finish}</p>
        </div>
        <span className="product-card__price">{money(product.price)}</span>
      </div>
    </Reveal>
  )
}
