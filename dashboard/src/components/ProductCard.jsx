import { useState } from 'react'
import './ProductCard.css'

const PLACEHOLDER = 'https://placehold.co/280x200/f0f4f8/0071CE?text=Producto'

export default function ProductCard({ product }) {
  const { name, brand, price, oldPrice, stock, category, imageUrl } = product
  const [added, setAdded] = useState(false)
  const [imgSrc, setImgSrc] = useState(imageUrl || PLACEHOLDER)

  const discount =
    oldPrice && oldPrice > price
      ? Math.round(((oldPrice - price) / oldPrice) * 100)
      : null

  const handleAdd = () => {
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <article className="product-card">
      <div className="product-card__img-wrap">
        {discount && (
          <span className="product-card__badge">
            <svg viewBox="0 0 12 12" fill="currentColor" className="badge-icon">
              <path d="M6 0l1.5 4.5H12L8.5 7l1.5 5L6 9.5 2 12l1.5-5L0 4.5h4.5L6 0z" />
            </svg>
            Rebaja
          </span>
        )}
        <img
          src={imgSrc}
          alt={name}
          className="product-card__img"
          onError={() => setImgSrc(PLACEHOLDER)}
          loading="lazy"
        />
      </div>

      <div className="product-card__body">
        <span className="product-card__category">{category}</span>

        <div className="product-card__prices">
          <span className="product-card__price">${price.toFixed(2)}</span>
          {oldPrice && (
            <span className="product-card__old-price">${oldPrice.toFixed(2)}</span>
          )}
          {discount && (
            <span className="product-card__discount">Ahorra {discount}%</span>
          )}
        </div>

        <p className="product-card__name">{name}</p>
        <p className="product-card__brand">{brand}</p>

        <div className="product-card__footer">
          {stock <= 5 && stock > 0 && (
            <span className="product-card__stock-warn">¡Últimas {stock} unidades!</span>
          )}
          {stock === 0 && (
            <span className="product-card__stock-out">Sin stock</span>
          )}

          <button
            className={`product-card__btn ${added ? 'added' : ''}`}
            onClick={handleAdd}
            disabled={stock === 0}
          >
            {added ? (
              <>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Agregado
              </>
            ) : (
              <>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                Agregar
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  )
}
