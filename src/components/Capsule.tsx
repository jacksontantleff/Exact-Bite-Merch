'use client'

import { useState } from 'react'
import { formatPrice, getColor, products, type ProductId } from '../data/catalog'
import { useCatalog } from '../store/catalog'

// Open the grid on the sculpted hoodie so the first card is never the forest boxy hoodie shown in the desktop hero.
const GRID_ORDER: ProductId[] = ['sculpted', 'hoodie', 'tee', 'sweater', 'pants', 'beanie', 'pombeanie']

export function Capsule({ onOpen }: { onOpen: (id: ProductId, colorId: string) => void }) {
  const ordered = [...products].sort((a, b) => {
    const ai = GRID_ORDER.indexOf(a.id)
    const bi = GRID_ORDER.indexOf(b.id)
    return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi)
  })
  return (
    <section className="capsule" id="capsule">
      <div className="section-head capsule-head">
        <p>Capsule 01</p>
        <h2>The Collection</h2>
        <span>Heavyweight fleece, cotton, and knit. Small embroidered marks throughout.</span>
      </div>
      <div className="capsule-grid">
        {ordered.map((product) => (
          <CapsuleCard key={product.id} productId={product.id} onOpen={onOpen} />
        ))}
      </div>
    </section>
  )
}

function CapsuleCard({ productId, onOpen }: { productId: ProductId; onOpen: (id: ProductId, colorId: string) => void }) {
  const product = products.find((item) => item.id === productId) ?? products[0]
  const catalog = useCatalog()
  const [colorId, setColorId] = useState(product.defaultColor)
  const color = getColor(product, colorId)

  return (
    <article className="capsule-card">
      <button
        className="capsule-photo"
        type="button"
        onClick={() => onOpen(product.id, color.id)}
        aria-label={`View ${product.name}`}
      >
        <img
          src={color.image}
          srcSet={`/products/card/${color.image.split('/').pop()!.slice(0, -4)}.webp 1000w`}
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw"
          alt={`${product.name} in ${color.name} with Exact Bite branding`}
          width={2000}
          height={2000}
          loading="lazy"
          decoding="async"
          fetchPriority="low"
        />
      </button>
      <div className="capsule-info">
        <button className="capsule-title" type="button" onClick={() => onOpen(product.id, color.id)}>
          <strong>{product.name}</strong>
          <span>{formatPrice(catalog.priceFor(product.id))}</span>
        </button>
        <div className="capsule-color-row">
          <div className="swatches" aria-label={`${product.name} color`}>
            {product.colors.map((item) => (
              <button
                key={item.id}
                type="button"
                className={item.id === color.id ? 'is-active' : ''}
                style={{ background: item.hex }}
                aria-label={item.name}
                aria-pressed={item.id === color.id}
                onClick={() => setColorId(item.id)}
              />
            ))}
          </div>
          <span className="capsule-color-name">{color.name}</span>
        </div>
      </div>
    </article>
  )
}
