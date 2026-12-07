import { money, imgStyle } from '../data.js'

export default function ProductCard({ product, liked, onLike, onView }) {
  return (
    <article className="card">
      <div className="card__img" onClick={() => onView(product)}>
        <img src={product.img} style={imgStyle(product.img)} alt={product.name} loading="lazy" />
        <button className="card__view" onClick={(e) => { e.stopPropagation(); onView(product) }}>
          VIEW DETAILS
        </button>
        <button
          className={`card__like ${liked ? 'on' : ''}`}
          aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'}
          onClick={(e) => { e.stopPropagation(); onLike(product.id) }}
        >
          <svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.1C.9 8.6 3 5 6.6 5c2.1 0 3.6 1.2 4.4 2.5h2C13.8 6.2 15.3 5 17.4 5 21 5 23.1 8.6 21.6 11.9 19.5 16.4 12 21 12 21z" /></svg>
        </button>
      </div>
      <p className="card__name">{product.name}</p>
      <span className="card__price">{money(product.price)}</span>
    </article>
  )
}
