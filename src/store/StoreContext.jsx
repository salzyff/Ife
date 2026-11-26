import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { products } from '../data/products'

const StoreContext = createContext(null)
const STORAGE_KEY = 'ile-store-v1'
export const FREE_SHIPPING_THRESHOLD = 2000000
export const STANDARD_SHIPPING = 45000

const lineKey = (id, finish) => `${id}__${finish || 'default'}`

function readStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    return {
      cart: Array.isArray(parsed.cart) ? parsed.cart : [],
      wishlist: Array.isArray(parsed.wishlist) ? parsed.wishlist : [],
    }
  } catch {
    return null
  }
}

export function StoreProvider({ children }) {
  const saved = useRef(readStorage()).current
  const [cart, setCart] = useState(saved?.cart ?? [])
  const [wishlist, setWishlist] = useState(saved?.wishlist ?? [])
  const [cartOpen, setCartOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [toast, setToast] = useState(null)
  const toastTimer = useRef(null)

  // Persist the basket + saved pieces between visits.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ cart, wishlist }))
    } catch {
      /* storage can be unavailable in private mode — fail silently */
    }
  }, [cart, wishlist])

  const showToast = useCallback((message) => {
    window.clearTimeout(toastTimer.current)
    setToast({ message, key: Date.now() })
    toastTimer.current = window.setTimeout(() => setToast(null), 2800)
  }, [])

  const addItem = useCallback(
    (product, qty = 1, finish) => {
      const chosen = finish || product.finishes?.[0]?.name || 'Standard'
      const key = lineKey(product.id, chosen)
      setCart((prev) => {
        const existing = prev.find((line) => line.key === key)
        if (existing) {
          return prev.map((line) =>
            line.key === key ? { ...line, qty: Math.min(99, line.qty + qty) } : line
          )
        }
        return [...prev, { key, id: product.id, qty, finish: chosen }]
      })
      showToast(`${product.name} added to your bag`)
    },
    [showToast]
  )

  const removeItem = useCallback((key) => {
    setCart((prev) => prev.filter((line) => line.key !== key))
  }, [])

  const setQty = useCallback((key, qty) => {
    if (qty < 1) {
      setCart((prev) => prev.filter((line) => line.key !== key))
      return
    }
    setCart((prev) =>
      prev.map((line) => (line.key === key ? { ...line, qty: Math.min(99, qty) } : line))
    )
  }, [])

  const clearCart = useCallback(() => setCart([]), [])

  const toggleWishlist = useCallback(
    (product) => {
      setWishlist((prev) => {
        if (prev.includes(product.id)) {
          showToast(`${product.name} removed from saved pieces`)
          return prev.filter((id) => id !== product.id)
        }
        showToast(`${product.name} saved for later`)
        return [...prev, product.id]
      })
    },
    [showToast]
  )

  const openCart = useCallback(() => {
    setCartOpen(true)
    setSearchOpen(false)
    setMenuOpen(false)
  }, [])
  const openSearch = useCallback(() => {
    setSearchOpen(true)
    setCartOpen(false)
    setMenuOpen(false)
  }, [])
  const openMenu = useCallback(() => {
    setMenuOpen(true)
    setCartOpen(false)
    setSearchOpen(false)
  }, [])
  const closeAll = useCallback(() => {
    setCartOpen(false)
    setSearchOpen(false)
    setMenuOpen(false)
  }, [])

  // Lock page scroll while an overlay is open.
  useEffect(() => {
    const open = cartOpen || searchOpen || menuOpen
    document.documentElement.style.overflow = open ? 'hidden' : ''
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [cartOpen, searchOpen, menuOpen])

  const lines = useMemo(
    () =>
      cart
        .map((line) => {
          const product = products.find((p) => p.id === line.id)
          return product ? { ...line, product, total: product.price * line.qty } : null
        })
        .filter(Boolean),
    [cart]
  )

  const subtotal = useMemo(() => lines.reduce((sum, line) => sum + line.total, 0), [lines])
  const count = useMemo(() => cart.reduce((sum, line) => sum + line.qty, 0), [cart])
  const shipping =
    subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING
  const tax = Math.round(subtotal * 0.075)
  const total = subtotal + shipping + tax

  const value = {
    cart,
    lines,
    count,
    subtotal,
    shipping,
    tax,
    total,
    wishlist,
    cartOpen,
    searchOpen,
    menuOpen,
    toast,
    addItem,
    removeItem,
    setQty,
    clearCart,
    toggleWishlist,
    openCart,
    openSearch,
    openMenu,
    closeAll,
    setCartOpen,
    setSearchOpen,
    setMenuOpen,
    showToast,
  }

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used inside <StoreProvider>')
  return ctx
}
