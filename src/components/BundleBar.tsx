'use client'

import { useState } from 'react'
import {
  defaultSize,
  formatPrice,
  getColor,
  getProduct,
  lookBundlePrice,
  lookSubtotal,
  looks,
} from '../data/catalog'
import { useBag } from '../store/bag'

export function BundleBar() {
  const look = looks.find((item) => item.id === 'everyday-uniform') ?? looks[0]
  const { addLook } = useBag()
  const [sizes, setSizes] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {}
    for (const piece of look.pieces) initial[piece.productId] = defaultSize(getProduct(piece.productId))
    return initial
  })

  return (
    <section className="bundle" id="look">
      <div className="bundle-copy">
        <p className="eyebrow">The Full Look</p>
        <h2>{look.name}</h2>
        <p>Hoodie, wide-leg pants, and beanie together — 10% off when you take the full look.</p>
        <div className="bundle-price">
          <strong>{formatPrice(lookBundlePrice(look))}</strong>
          <s>{formatPrice(lookSubtotal(look))}</s>
        </div>
      </div>
      <div className="bundle-pieces">
        {look.pieces.map((piece) => {
          const product = getProduct(piece.productId)
          const color = getColor(product, piece.colorId)
          return (
            <div className="bundle-piece" key={piece.productId}>
              <img
                src={color.image}
                srcSet={`/products/card/${color.image.split('/').pop()} 1200w, ${color.image} 2000w`}
                sizes="(max-width: 900px) 30vw, 160px"
                alt={`${product.name} in ${color.name}`}
                width={2000}
                height={2000}
                loading="lazy"
                decoding="async"
              />
              <strong>{product.name}</strong>
              <span>{color.name}</span>
              <div className={`size-row ${product.sizes.length === 1 ? 'is-os' : ''}`}>
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    className={sizes[product.id] === size ? 'is-active' : ''}
                    aria-pressed={sizes[product.id] === size}
                    onClick={() => setSizes((current) => ({ ...current, [product.id]: size }))}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )
        })}
      </div>
      <button className="solid-btn bundle-add" type="button" onClick={() => addLook(look, sizes)}>
        Add full look — {formatPrice(lookBundlePrice(look))}
      </button>
    </section>
  )
}
