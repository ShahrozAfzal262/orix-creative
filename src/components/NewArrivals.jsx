import { useEffect, useRef, useState } from 'react'
import Reveal from './Reveal.jsx'
import ProductCard from './ProductCard.jsx'
import { products, categories } from '../data.js'

export default function NewArrivals({ liked, onLike, onView }) {
  const [cat, setCat] = useState('All')
  const [open, setOpen] = useState(false)
  const [showAll, setShowAll] = useState(false)
  const dropRef = useRef(null)

  // Dropdown ke bahar click → band
  useEffect(() => {
    const close = (e) => { if (!dropRef.current?.contains(e.target)) setOpen(false) }
    document.addEventListener('click', close)
    return () => document.removeEventListener('click', close)
  }, [])

  const filtered = cat === 'All' ? products : products.filter((p) => p.cat === cat)
  const list = showAll ? filtered : filtered.slice(0, 8)

  return (
    <section className="section arrivals" id="arrivals">
      <Reveal className="head">
        <small>{filtered.length} Items</small>
        <h2>NEW ARRIVALS</h2>
        <div className="drop" ref={dropRef}>
          <button className="drop__btn" onClick={() => setOpen(!open)} aria-expanded={open}>
            {cat === 'All' ? 'All brands' : cat} <i className={open ? 'up' : ''}>⌄</i>
          </button>
          <ul className={`drop__menu ${open ? 'open' : ''}`}>
            {categories.map((c) => (
              <li key={c}>
                <button
                  className={c === cat ? 'active' : ''}
                  onClick={() => { setCat(c); setOpen(false); setShowAll(false) }}
                >
                  {c === 'All' ? 'All brands' : c}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      {/* key={cat} → filter badalne par cards dobara animate hote hain */}
      <div className="grid4" key={cat + showAll}>
        {list.map((p, i) => (
          <Reveal key={p.id} delay={(i % 4) * 110}>
            <ProductCard product={p} liked={liked.includes(p.id)} onLike={onLike} onView={onView} />
          </Reveal>
        ))}
      </div>

      {filtered.length > 8 && (
        <div className="center">
          <button className="btn-line" onClick={() => setShowAll(!showAll)}>
            {showAll ? 'SHOW LESS' : `VIEW ALL ${filtered.length}`}
          </button>
        </div>
      )}
    </section>
  )
}
