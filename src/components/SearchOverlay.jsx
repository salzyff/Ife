import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { products, money } from '../data/products'
import { useStore } from '../store/StoreContext'
import SmartImage from './SmartImage'
import { ArrowUpRight, Close, Search } from './Icons'

const SUGGESTIONS = ['Sofa', 'Adire', 'Iroko', 'Brass', 'New']

export default function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useStore()
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    if (!searchOpen) return
    const timer = window.setTimeout(() => inputRef.current?.focus(), 350)
    return () => window.clearTimeout(timer)
  }, [searchOpen])

  useEffect(() => {
    if (!searchOpen) setQuery('')
  }, [searchOpen])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    return products.filter((product) =>
      [product.name, product.category, product.finish, product.blurb]
        .join(' ')
        .toLowerCase()
        .includes(q)
    )
  }, [query])

  const close = () => setSearchOpen(false)

  return (
    <div className={`search-overlay ${searchOpen ? 'is-open' : ''}`.trim()} aria-hidden={!searchOpen}>
      <div className="search-overlay__bar">
        <span className="search-overlay__label">Search</span>
        <button type="button" className="icon-btn" onClick={close} aria-label="Close search">
          <Close size={22} />
        </button>
      </div>

      <div className="search-overlay__inner">
        <div className="search-overlay__field">
          <Search size={26} />
          <label htmlFor="site-search" className="visually-hidden">
            Search the collection
          </label>
          <input
            id="site-search"
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="What are you looking for?"
            autoComplete="off"
            spellCheck="false"
          />
          {query && (
            <button type="button" className="search-overlay__clear" onClick={() => setQuery('')}>
              Clear
            </button>
          )}
        </div>

        {!query ? (
          <div className="search-overlay__start">
            <div className="search-overlay__suggest">
              <p className="eyebrow eyebrow--plain">Popular right now</p>
              <div className="chips">
                {SUGGESTIONS.map((suggestion) => (
                  <button
                    type="button"
                    key={suggestion}
                    className="chip"
                    onClick={() => setQuery(suggestion)}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>

            <div className="search-overlay__featured">
              <p className="eyebrow eyebrow--plain">New to the studio</p>
              <ul>
                {products
                  .filter((product) => product.tag === 'New')
                  .slice(0, 3)
                  .map((product) => (
                    <li key={product.id}>
                      <Link to={`/product/${product.slug}`} onClick={close}>
                        <SmartImage src={product.images[0]} alt="" ratio="1 / 1" />
                        <span>
                          <strong>{product.name}</strong>
                          <em>{money(product.price)}</em>
                        </span>
                        <ArrowUpRight size={16} />
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          </div>
        ) : (
          <div className="search-results">
            <p className="search-results__count">
              {results.length} {results.length === 1 ? 'piece' : 'pieces'} for “{query}”
            </p>

            {results.length === 0 ? (
              <div className="search-results__empty">
                <h3>
                  Nothing found for <em>“{query}”</em>
                </h3>
                <p>Try a material, a room, or a category — or browse the full collection.</p>
                <Link to="/shop" className="btn btn--dark" onClick={close}>
                  <span>View all pieces</span>
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            ) : (
              <ul className="search-results__list">
                {results.slice(0, 6).map((product) => (
                  <li key={product.id}>
                    <Link to={`/product/${product.slug}`} onClick={close}>
                      <SmartImage src={product.images[0]} alt="" ratio="1 / 1" />
                      <span className="search-results__name">
                        <strong>{product.name}</strong>
                        <em>
                          {product.category} · {product.finish}
                        </em>
                      </span>
                      <span className="search-results__price">{money(product.price)}</span>
                      <ArrowUpRight size={18} />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      <div className="search-overlay__foot">
        <span>Press Esc to close</span>
        <span>ILÉ — Objects of quiet intention, Lagos</span>
      </div>
    </div>
  )
}
