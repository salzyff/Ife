import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CATEGORIES, products } from '../data/products'
import ProductCard from '../components/ProductCard'
import Reveal from '../components/Reveal'
import { ChevronDown, Close } from '../components/Icons'

const SORTS = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest first' },
  { value: 'price-asc', label: 'Price — low to high' },
  { value: 'price-desc', label: 'Price — high to low' },
  { value: 'name', label: 'Alphabetical' },
]

export default function Shop() {
  const [params, setParams] = useSearchParams()
  const category = params.get('category') || 'All'
  const sort = params.get('sort') || 'featured'

  const activeCategory = CATEGORIES.includes(category) ? category : 'All'

  const filtered = useMemo(() => {
    const list =
      activeCategory === 'All'
        ? [...products]
        : products.filter((product) => product.category === activeCategory)

    switch (sort) {
      case 'price-asc':
        return list.sort((a, b) => a.price - b.price)
      case 'price-desc':
        return list.sort((a, b) => b.price - a.price)
      case 'newest':
        return list.sort((a, b) => new Date(b.date) - new Date(a.date))
      case 'name':
        return list.sort((a, b) => a.name.localeCompare(b.name))
      default:
        return list.sort(
          (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured))
        )
    }
  }, [activeCategory, sort])

  const setCategory = (next) => {
    const nextParams = new URLSearchParams(params)
    if (next === 'All') nextParams.delete('category')
    else nextParams.set('category', next)
    setParams(nextParams, { replace: true })
  }

  const setSort = (next) => {
    const nextParams = new URLSearchParams(params)
    if (next === 'featured') nextParams.delete('sort')
    else nextParams.set('sort', next)
    setParams(nextParams, { replace: true })
  }

  return (
    <div className="shop-page">
      <section className="page-hero container">
        <Reveal>
          <p className="eyebrow">
            <span className="eyebrow__line" aria-hidden="true" />
            The collection — Lagos, 2026
          </p>
          <h1 className="page-title">
            Pieces for <em>considered</em> living.
          </h1>
        </Reveal>
        <Reveal className="page-hero__aside" delay={120}>
          <p>
            Fifteen enduring designs, made by hand in Lagos from iroko, adire, raffia and brass.
            Everything here is intended to be lived with, not looked at.
          </p>
          <span className="page-hero__count">
            {String(products.length).padStart(2, '0')} pieces
          </span>
        </Reveal>
      </section>

      <section className="shop container">
        <div className="shop__toolbar">
          <div className="shop__filters" role="group" aria-label="Filter by category">
            {CATEGORIES.map((item) => (
              <button
                key={item}
                type="button"
                className={`chip ${activeCategory === item ? 'is-active' : ''}`.trim()}
                onClick={() => setCategory(item)}
                aria-pressed={activeCategory === item}
              >
                {item}
                {item !== 'All' && (
                  <span className="chip__count">
                    {products.filter((product) => product.category === item).length}
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="shop__sort">
            <label htmlFor="sort" className="shop__sort-label">
              Sort
            </label>
            <div className="select-wrap">
              <select id="sort" value={sort} onChange={(event) => setSort(event.target.value)}>
                {SORTS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <ChevronDown size={14} />
            </div>
          </div>
        </div>

        <div className="shop__meta">
          <p>
            Showing <strong>{filtered.length}</strong>{' '}
            {filtered.length === 1 ? 'piece' : 'pieces'}
            {activeCategory !== 'All' && (
              <>
                {' '}
                in <em>{activeCategory}</em>
              </>
            )}
          </p>
          {(activeCategory !== 'All' || sort !== 'featured') && (
            <button
              type="button"
              className="shop__reset"
              onClick={() => setParams({}, { replace: true })}
            >
              <Close size={13} /> Clear filters
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="shop__empty">
            <h2>
              Nothing here <em>yet.</em>
            </h2>
            <p>Try another category — or browse everything we make.</p>
            <button type="button" className="btn btn--dark" onClick={() => setCategory('All')}>
              <span>View all pieces</span>
            </button>
          </div>
        ) : (
          <div className="shop__grid" key={`${activeCategory}-${sort}`}>
            {filtered.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        )}

        <Reveal className="shop__note">
          <p className="eyebrow eyebrow--plain">A note on making</p>
          <p className="shop__note-text">
            Most pieces are made to order in three to six weeks by our workshop in Lagos. If you
            need something sooner, write to us — we keep a small number of pieces in the studio,
            ready to go.
          </p>
          <a href="mailto:studio@ile.example" className="link-arrow" data-cursor="link">
            studio@ile.example
          </a>
        </Reveal>
      </section>
    </div>
  )
}
