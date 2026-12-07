import { useCallback, useEffect, useState } from 'react'
import AnnouncementBar from './components/AnnouncementBar.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import NewArrivals from './components/NewArrivals.jsx'
import Statement from './components/Statement.jsx'
import Looks from './components/Looks.jsx'
import Brands from './components/Brands.jsx'
import Seasonal from './components/Seasonal.jsx'
import Footer from './components/Footer.jsx'
import QuickView from './components/QuickView.jsx'
import CartDrawer from './components/CartDrawer.jsx'

export default function App() {
  const [bar, setBar] = useState(true)
  const [liked, setLiked] = useState([])
  const [cart, setCart] = useState([])
  const [viewing, setViewing] = useState(null)
  const [cartOpen, setCartOpen] = useState(false)
  const [toast, setToast] = useState('')

  // Toast 2.2s baad khud gayab
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(''), 2200)
    return () => clearTimeout(t)
  }, [toast])

  // Modal / drawer khula ho to background scroll lock
  useEffect(() => {
    document.documentElement.classList.toggle('lock', Boolean(viewing || cartOpen))
  }, [viewing, cartOpen])

  const toggleLike = (id) =>
    setLiked((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id]))

  const addToBag = (product, size) => {
    const key = `${product.id}-${size}`
    setCart((c) => {
      const found = c.find((i) => i.key === key)
      return found
        ? c.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i))
        : [...c, { ...product, key, size, qty: 1 }]
    })
    setViewing(null)
    setToast(`${product.name} added to bag`)
  }

  const changeQty = (key, d) =>
    setCart((c) => c.map((i) => (i.key === key ? { ...i, qty: i.qty + d } : i)).filter((i) => i.qty > 0))

  const closeView = useCallback(() => setViewing(null), [])
  const bagCount = cart.reduce((s, i) => s + i.qty, 0)

  return (
    <>
      {bar && <AnnouncementBar onClose={() => setBar(false)} />}
      <Navbar bagCount={bagCount} onBagClick={() => setCartOpen(true)} topOffset={bar ? 36 : 0} />

      <main>
        <Hero />
        <NewArrivals liked={liked} onLike={toggleLike} onView={setViewing} />
        <Statement />
        <Looks />
        <Brands />
        <Seasonal />
      </main>

      <Footer />

      <QuickView product={viewing} onClose={closeView} onAdd={addToBag} />
      <CartDrawer open={cartOpen} items={cart} onClose={() => setCartOpen(false)} onQty={changeQty} />
      <div className={`toast ${toast ? 'show' : ''}`} role="status">{toast}</div>
    </>
  )
}
