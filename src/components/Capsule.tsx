'use client'

import { useState } from 'react'
import { defaultSize, formatPrice, getColor, products, type ProductId } from '../data/catalog'
import { useBag } from '../store/bag'
import { useCatalog } from '../store/catalog'

export function Capsule({ onSelect }: { onSelect: (id: ProductId) => void }) {
  return (
    <section className="capsule" id="capsule">
      <div className="section-head">
        <p>Capsule 01</p>
        <h2>Four pieces. One uniform.</h2>
      </div>
      <div className="capsule-grid">
        {products.map((product) => (
          <CapsuleCard key={product.id} productId={product.id} onSelect={onSelect} />
        ))}
      </div>
    </section>
  )
}

function CapsuleCard({ productId, onSelect }: { productId: ProductId; onSelect: (id: ProductId) => void }) {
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
        onClick={() => {
          onSelect(product.id)
          document.getElementById('studio')?.scrollIntoView({ behavior: 'smooth' })
        }}
      >
        <img src={color.image} alt={product.name} />
      </button>
      <div>
        <strong>{product.name}</strong>
        <span>{formatPrice(catalog.priceFor(product.id))}</span>
        <div className="swatches" aria-label={`${product.name} color`}>
          {product.colors.map((item) => (
            <button
              key={item.id}
              type="button"
              className={item.id === color.id ? 'is-active' : ''}
              style={{ background: item.hex }}
              aria-label={item.name}
              onClick={() => setColorId(item.id)}
            />
          ))}
        </div>
        <div className={`size-row ${product.sizes.length === 1 ? 'is-os' : ''}`}>
          {product.sizes.map((item) => (
            <button
              key={item}
              type="button"
              className={size === item ? 'is-active' : ''}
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
          {soldOut ? 'Sold out' : 'Add to bag'}
        </button>
      </div>
    </article>
  )
}
