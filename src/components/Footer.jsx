import { Link } from 'react-router-dom'
import Newsletter from './Newsletter'
import { ArrowUpRight, Instagram, Pinterest } from './Icons'

const shopLinks = [
  { label: 'All pieces', to: '/shop' },
  { label: 'Seating', to: '/shop?category=Seating' },
  { label: 'Lighting', to: '/shop?category=Lighting' },
  { label: 'Tables & storage', to: '/shop?category=Tables' },
  { label: 'Objects', to: '/shop?category=Objects' },
]

const studioLinks = [
  { label: 'Our story', to: '/studio' },
  { label: 'Materials', to: '/studio#materials' },
  { label: 'Journal', to: '/studio#journal' },
  { label: 'Saved pieces', to: '/saved' },
]

const careLinks = [
  { label: 'Delivery & returns', to: '/studio#care' },
  { label: 'Care guide', to: '/studio#care' },
  { label: 'Trade programme', to: '/studio#care' },
  { label: 'Contact', to: '/studio#contact' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <Newsletter variant="footer" />

        <div className="footer__grid">
          <div className="footer__brand">
            <Link to="/" className="footer__logo" aria-label="Ilé — home">
              ILÉ
            </Link>
            <p>
              A considered collection of furniture, lighting and textiles, designed in Lagos and
              made by hand across Nigeria — in iroko, adire, raffia and brass.
            </p>
            <p className="footer__greeting">Ẹ kú àbọ̀ — welcome home.</p>
            <div className="footer__socials">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Ilé on Instagram">
                <Instagram size={18} />
              </a>
              <a href="https://pinterest.com" target="_blank" rel="noreferrer" aria-label="Ilé on Pinterest">
                <Pinterest size={18} />
              </a>
            </div>
          </div>

          <nav className="footer__col" aria-label="Shop">
            <h3>Shop</h3>
            <ul>
              {shopLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer__col" aria-label="Studio">
            <h3>Studio</h3>
            <ul>
              {studioLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer__col" aria-label="Care">
            <h3>Care</h3>
            <ul>
              {careLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="footer__wordmark" aria-hidden="true">
          <span>ILÉ</span>
        </div>

        <div className="footer__bottom">
          <p>© {year} Ilé Studio Ltd. Lagos, Nigeria.</p>
          <div className="footer__legal">
            <a href="#privacy">Privacy</a>
            <a href="#terms">Terms</a>
            <a href="#cookies">Cookies</a>
          </div>
          <a href="#top" className="footer__top">
            Back to top <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </footer>
  )
}
