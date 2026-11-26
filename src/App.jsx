import { useCallback, useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { useStore } from './store/StoreContext'
import Preloader from './components/Preloader'
import Cursor from './components/Cursor'
import ScrollProgress from './components/ScrollProgress'
import Header, { AnnouncementBar } from './components/Header'
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'
import SearchOverlay from './components/SearchOverlay'
import MobileMenu from './components/MobileMenu'
import Toast from './components/Toast'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Product from './pages/Product'
import Saved from './pages/Saved'
import Checkout from './pages/Checkout'
import Studio from './pages/Studio'
import NotFound from './pages/NotFound'

export default function App() {
  const [ready, setReady] = useState(false)
  const [showPreloader, setShowPreloader] = useState(true)
  const location = useLocation()
  const { closeAll, openSearch } = useStore()

  const finishLoading = useCallback(() => {
    setReady(true)
    window.setTimeout(() => setShowPreloader(false), 40)
  }, [])

  // Scroll handling for route and anchor changes.
  useEffect(() => {
    if (location.hash) {
      const target = location.hash
      window.requestAnimationFrame(() => {
        const el = document.querySelector(target)
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    }
    closeAll()
  }, [location.pathname, location.hash, closeAll])

  // Escape closes overlays; "/" opens search.
  useEffect(() => {
    const onKeyDown = (event) => {
      const tag = document.activeElement?.tagName
      const typing =
        tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || document.activeElement?.isContentEditable

      if (event.key === 'Escape') closeAll()
      if (event.key === '/' && !typing) {
        event.preventDefault()
        openSearch()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [closeAll, openSearch])

  return (
    <div className={`app ${ready ? 'is-ready' : ''}`.trim()} id="top">
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      {showPreloader && <Preloader onDone={finishLoading} />}

      <Cursor />
      <ScrollProgress />
      <AnnouncementBar />
      <Header />

      <main id="main" className="main" key={location.pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:slug" element={<Product />} />
          <Route path="/saved" element={<Saved />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/studio" element={<Studio />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
      <CartDrawer />
      <SearchOverlay />
      <MobileMenu />
      <Toast />
    </div>
  )
}
