import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useStore } from '../store/StoreContext'
import { ArrowUpRight, Close, Instagram, Pinterest } from './Icons'

const PRIMARY = [
  { label: 'Shop all', to: '/shop' },
  { label: 'Seating', to: '/shop?category=Seating' },
  { label: 'Lighting', to: '/shop?category=Lighting' },
  { label: 'Tables', to: '/shop?category=Tables' },
  { label: 'Objects', to: '/shop?category=Objects' },
  { label: 'Studio', to: '/studio' },
]

const SECONDARY = [
  { label: 'Saved pieces', to: '/saved' },
  { label: 'Delivery & returns', to: '/studio#care' },
  { label: 'Contact', to: '/studio#contact' },
]

export default function MobileMenu() {
  const { menuOpen, setMenuOpen, closeAll } = useStore()
  const location = useLocation()

  useEffect(() => {
    setMenuOpen(false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname, location.search])

  return (
    <div className={`mobile-menu ${menuOpen ? 'is-open' : ''}`.trim()} aria-hidden={!menuOpen}>
      <div className="mobile-menu__head">
        <Link to="/" className="mobile-menu__logo" onClick={closeAll}>
          ILÉ
        </Link>
        <button
          type="button"
          className="icon-btn icon-btn--light"
          onClick={() => setMenuOpen(false)}
          aria-label="Close menu"
        >
          <Close size={24} />
        </button>
      </div>

      <nav className="mobile-menu__nav" aria-label="Mobile">
        <ul>
          {PRIMARY.map((link, i) => (
            <li key={link.to} style={{ '--i': i }}>
              <Link to={link.to} onClick={closeAll}>
                <span className="mobile-menu__index">0{i + 1}</span>
                <span>{link.label}</span>
                <ArrowUpRight size={24} />
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mobile-menu__foot">
        <div className="mobile-menu__secondary">
          {SECONDARY.map((link) => (
            <Link key={link.to} to={link.to} onClick={closeAll}>
              {link.label}
            </Link>
          ))}
        </div>
        <div className="mobile-menu__contact">
          <a href="mailto:studio@ile.example">studio@ile.example</a>
          <div className="mobile-menu__socials">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
              <Instagram size={18} />
            </a>
            <a href="https://pinterest.com" target="_blank" rel="noreferrer" aria-label="Pinterest">
              <Pinterest size={18} />
            </a>
          </div>
        </div>
        <p className="mobile-menu__note">Lagos, Nigeria · Est. 2014</p>
      </div>
    </div>
  )
}
