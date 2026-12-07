import { useEffect, useState } from 'react'
import { money, imgStyle } from '../data.js'

const sizes = ['XS', 'S', 'M', 'L', 'XL']

export default function QuickView({ product, onClose, onAdd }) {
  const [size, setSize] = useState('M')
  const open = Boolean(product)

  useEffect(() => {
    if (!open) return
    setSize('M')
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <div className={`modal ${open ? 'open' : ''}`} onClick={onClose} aria-hidden={!open}>
      {product && (
        <div className="modal__box" role="dialog" aria-label={product.name} onClick={(e) => e.stopPropagation()}>
          <button className="modal__x" onClick={onClose} aria-label="Close">×</button>
          <div className="modal__img"><img src={product.img} style={imgStyle(product.img)} alt={product.name} /></div>
          <div className="modal__info">
            <small>{product.cat.toUpperCase()}</small>
            <h3>{product.name}</h3>
            <p className="modal__price">{money(product.price)}</p>
            <p className="modal__desc">
              Crafted in premium fabric with a relaxed, modern fit. Limited edition piece — once it is gone, it is gone.
            </p>
            <div className="sizes">
              {sizes.map((s) => (
                <button key={s} className={s === size ? 'active' : ''} onClick={() => setSize(s)}>{s}</button>
              ))}
            </div>
            <button className="btn-dark" onClick={() => onAdd(product, size)}>ADD TO BAG</button>
          </div>
        </div>
      )}
    </div>
  )
}
