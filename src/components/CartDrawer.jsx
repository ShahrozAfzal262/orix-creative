import { money, imgStyle } from '../data.js'

export default function CartDrawer({ open, items, onClose, onQty }) {
  const total = items.reduce((s, it) => s + it.price * it.qty, 0)

  return (
    <div className={`drawer ${open ? 'open' : ''}`} aria-hidden={!open}>
      <div className="drawer__bg" onClick={onClose} />
      <aside className="drawer__panel">
        <div className="drawer__head">
          <h3>YOUR BAG ({items.reduce((s, i) => s + i.qty, 0)})</h3>
          <button onClick={onClose} aria-label="Close bag">×</button>
        </div>

        {items.length === 0 ? (
          <p className="drawer__empty">Your bag is empty.</p>
        ) : (
          <ul className="drawer__list">
            {items.map((it) => (
              <li key={it.key}>
                <img src={it.img} style={imgStyle(it.img)} alt={it.name} />
                <div>
                  <p>{it.name}</p>
                  <small>Size {it.size}</small>
                  <div className="qty">
                    <button onClick={() => onQty(it.key, -1)} aria-label="Decrease">−</button>
                    <span>{it.qty}</span>
                    <button onClick={() => onQty(it.key, 1)} aria-label="Increase">+</button>
                  </div>
                </div>
                <span>{money(it.price * it.qty)}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="drawer__foot">
          <div><span>Subtotal</span><strong>{money(total)}</strong></div>
          <button className="btn-dark" disabled={!items.length}>CHECKOUT</button>
        </div>
      </aside>
    </div>
  )
}
