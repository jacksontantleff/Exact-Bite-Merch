'use client'

import { useState } from 'react'
import { defaultSize, formatPrice, getColor, products, type ProductId } from '../data/catalog'
import { useBag } from '../store/bag'
import { useCatalog } from '../store/catalog'

export function Capsule({ onOpen }: { onOpen: (id: ProductId, colorId: string) => void }) {
  return (
    <section className="capsule" id="capsule">
      <div className="section-head capsule-head">
        <p>Capsule 01</p>
        <h2>The Collection</h2>
        <span>Five embroidered pieces. Heavyweight blanks. Direct-stitched Exact Bite mark on every one.</span>
      </div>
      <div className="capsule-grid">
        {products.map((product) => (
          <CapsuleCard key={product.id} productId={product.id} onOpen={onOpen} />
        ))}
      </div>
    </section>
  )
}

function CapsuleCard({ productId, onOpen }: { productId: ProductId; onOpen: (id: ProductId, colorId: string) => void }) {
  const product = products.find((item) => item.id === productId) ?? products[0]
  const { addItem } = useBag()
  const catalog = useCatalog()
  const [colorId, setColorId] = useState(product.defaultColor)
  const [size, setSize] = useState(defaultSize(product))
  const color = getColor(product, colorId)
  const soldOut = catalog.soldOut(product.id, color.id, size)

  return (
    <article className="capsule-card">
      <button
        className="capsule-photo"
        type="button"
        onClick={() => onOpen(product.id, color.id)}
        aria-label={`View ${product.name} details`}
      >
        <img src={color.image} alt={`${product.name} in ${color.name} with embroidered Exact Bite mark`} />
        <span className="capsule-view">View details</span>
      </button>
      <div className="capsule-info">
        <div className="capsule-badges" aria-label="Product specifications">
          {product.badges.map((badge) => (
            <span className="capsule-badge" key={badge}>
              {badge}
            </span>
          ))}
        </div>
        <div className="capsule-title">
          <strong>{product.name}</strong>
          <span>{formatPrice(catalog.priceFor(product.id))}</span>
        </div>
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
        <div className={`size-row ${product.sizes.length === 1 ? 'is-os' : ''}`} aria-label={`${product.name} size`}>
          {product.sizes.map((item) => (
            <button
              key={item}
              type="button"
              className={item === size ? 'is-active' : ''}
              aria-pressed={item === size}
              onClick={() => setSize(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <button
          className="solid-btn"
          type="button"
          disabled={soldOut}
          onClick={() => addItem(product.id, color.id, size)}
        >
          {soldOut ? 'Sold out' : `Add to bag — ${formatPrice(catalog.priceFor(product.id))}`}
        </button>
      </div>
    </article>
  )
}
