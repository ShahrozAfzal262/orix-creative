import { useEffect, useState } from 'react'
import { navLinks } from '../data.js'

export default function Navbar({ bagCount, onBagClick, topOffset }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)

  // Scroll down par navbar chhup jaye, scroll up par wapas aaye
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 40)
      setHidden(y > 300 && y > last)
      last = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Mobile menu khula ho to page scroll band
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  const cls = ['nav', scrolled && 'nav--solid', hidden && !open && 'nav--hidden', open && 'nav--open']
    .filter(Boolean)
    .join(' ')

  return (
    <header className={cls} style={{ top: scrolled ? 0 : topOffset }}>
      <a href="#top" className="nav__logo" onClick={() => setOpen(false)}>PROSHOP</a>

      <nav className="nav__links">
        {navLinks.map((l) => (
          <a key={l} href="#arrivals">{l}</a>
        ))}
      </nav>

      <div className="nav__right">
        <a href="#footer">My Account</a>
        <a href="#footer">Wishlist</a>
        <button className="nav__bag" onClick={onBagClick}>
          Bag {bagCount > 0 && <span key={bagCount} className="nav__count">{bagCount}</span>}
        </button>
      </div>

      <button className="nav__mbag" onClick={onBagClick} aria-label="Open bag">
        Bag {bagCount > 0 && <span key={bagCount} className="nav__count">{bagCount}</span>}
      </button>
      <button className={`burger ${open ? 'open' : ''}`} onClick={() => setOpen(!open)} aria-label="Menu">
        <span /><span />
      </button>

      <div className={`mmenu ${open ? 'open' : ''}`}>
        {[...navLinks, 'My Account', 'Wishlist'].map((l, i) => (
          <a key={l} href="#arrivals" style={{ '--i': i }} onClick={() => setOpen(false)}>{l}</a>
        ))}
      </div>
    </header>
  )
}
