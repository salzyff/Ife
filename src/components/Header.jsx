import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useStore } from '../store/StoreContext'
import Marquee from './Marquee'
import { Bag, Heart, Menu, Search } from './Icons'

const LINKS = [
  { label: 'Shop', to: '/shop' },
  { label: 'Seating', to: '/shop?category=Seating' },
  { label: 'Lighting', to: '/shop?category=Lighting' },
  { label: 'Studio', to: '/studio' },
]

export function AnnouncementBar() {
  return (
    <div className="announcement">
      <Marquee speed={44}>
        <span className="announcement__item">
          Complimentary delivery on orders over ₦2,000,000
          <span className="announcement__star">✳</span>
          The 2026 collection is now live
          <span className="announcement__star">✳</span>
          Made by hand in Lagos, Nigeria
          <span className="announcement__star">✳</span>
        </span>
      </Marquee>
    </div>
  )
}

export default function Header() {
  const { count, wishlist, openCart, openSearch, openMenu } = useStore()
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''}`.trim()}>
      <div className="header__inner container">
        <button
          className="header__icon header__menu-btn"
          onClick={openMenu}
          aria-label="Open menu"
          type="button"
        >
          <Menu size={22} />
        </button>

        <nav className="header__nav" aria-label="Primary">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `header__link ${isActive && link.to === '/shop' ? 'is-active' : ''}`.trim()
              }
              end={link.to === '/shop'}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <Link to="/" className="header__logo" aria-label="Ilé — home">
          ILÉ
        </Link>

        <div className="header__actions">
          <button
            className="header__icon header__icon--search"
            onClick={openSearch}
            aria-label="Search"
            type="button"
          >
            <Search size={19} />
          </button>

          <Link
            to="/saved"
            className={`header__icon header__saved ${
              location.pathname === '/saved' ? 'is-active' : ''
            }`}
            aria-label={`Saved pieces${wishlist.length ? `, ${wishlist.length}` : ''}`}
          >
            <Heart size={19} filled={wishlist.length > 0} />
            {wishlist.length > 0 && <span className="header__badge">{wishlist.length}</span>}
          </Link>

          <button
            className="header__icon header__bag"
            onClick={openCart}
            aria-label={`Open bag${count ? `, ${count} items` : ''}`}
            type="button"
          >
            <Bag size={20} />
            {count > 0 && <span className="header__badge header__badge--bag">{count}</span>}
          </button>
        </div>
      </div>
    </header>
  )
}
