'use client'

import { useEffect, useRef, useState } from 'react'
import { formatPrice, getColor, getProduct, type ProductId } from '../data/catalog'
import { useBag } from '../store/bag'
import { useCatalog } from '../store/catalog'
import { SizeGuide } from './SizeGuide'

export function ProductDetail({
  productId,
  initialColorId,
  onClose,
}: {
  productId: ProductId
  initialColorId: string
  onClose: () => void
}) {
  const product = getProduct(productId)
  const { addItem } = useBag()
  const catalog = useCatalog()
  const [colorId, setColorId] = useState(initialColorId)
  const [size, setSize] = useState<string | null>(product.sizes.length === 1 ? product.sizes[0] : null)
  const [index, setIndex] = useState(0)
  const touchX = useRef<number | null>(null)
  const color = getColor(product, colorId)
  const soldOut = size ? catalog.soldOut(product.id, color.id, size) : false
  const gallery = color.gallery?.length ? color.gallery : [{ src: color.image, label: 'Front' }]
  const current = gallery[Math.min(index, gallery.length - 1)]

  const go = (next: number) => setIndex((next + gallery.length) % gallery.length)

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') setIndex((i) => (i + 1) % gallery.length)
      if (event.key === 'ArrowLeft') setIndex((i) => (i - 1 + gallery.length) % gallery.length)
    }
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose, gallery.length])

  return (
    <div className="detail-overlay" role="dialog" aria-modal="true" aria-label={product.name}>
      <button className="detail-scrim" type="button" aria-label="Close details" onClick={onClose} />
      <div className="detail-panel">
        <button className="detail-close" type="button" onClick={onClose} aria-label="Close details">
          ×
        </button>
        <div className="detail-media">
          <div
            className="detail-stage"
            onTouchStart={(event) => {
              touchX.current = event.touches[0]?.clientX ?? null
            }}
            onTouchEnd={(event) => {
              if (touchX.current == null) return
              const dx = (event.changedTouches[0]?.clientX ?? touchX.current) - touchX.current
              touchX.current = null
              if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1))
            }}
          >
            <img
              key={current.src}
              src={current.src}
              alt={product.name + ' in ' + color.name + ' — ' + current.label}
              width={2000}
              height={2000}
              decoding="async"
            />
            {gallery.length > 1 && (
              <>
                <button className="detail-arrow is-prev" type="button" onClick={() => go(index - 1)} aria-label="Previous image">
                  ‹
                </button>
                <button className="detail-arrow is-next" type="button" onClick={() => go(index + 1)} aria-label="Next image">
                  ›
                </button>
              </>
            )}
          </div>
          {gallery.length > 1 && (
            <span className="detail-caption">
              {current.label} · {index + 1}/{gallery.length}
            </span>
          )}
          {gallery.length > 1 && (
            <div className="detail-gallery" aria-label="Product images">
              {gallery.map((item, i) => (
                <button
                  key={item.src}
                  type="button"
                  className={i === index ? 'is-active' : ''}
                  onClick={() => setIndex(i)}
                  aria-label={item.label}
                  aria-pressed={i === index}
                >
                  <img src={item.src} alt="" loading="lazy" decoding="async" width={2000} height={2000} />
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="detail-info">
          <p className="eyebrow">Capsule 01</p>
          <h2>{product.name}</h2>
          <strong className="detail-price">{formatPrice(catalog.priceFor(product.id))}</strong>

          <p className="eyebrow">Color — {color.name}</p>
          <div className="swatches">
            {product.colors.map((item) => (
              <button
                key={item.id}
                type="button"
                className={item.id === color.id ? 'is-active' : ''}
                style={{ background: item.hex }}
                aria-label={item.name}
                aria-pressed={item.id === color.id}
                onClick={() => {
                  setColorId(item.id)
                  setIndex(0)
                }}
              />
            ))}
          </div>

          <p className="eyebrow detail-size-label">Size</p>
          <div className={'size-row ' + (product.sizes.length === 1 ? 'is-os' : '')}>
            {product.sizes.map((item) => (
              <button
                key={item}
                type="button"
                className={size === item ? 'is-active' : ''}
                aria-pressed={size === item}
                onClick={() => setSize(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <button
            className="solid-btn"
            type="button"
            disabled={!size || soldOut}
            onClick={() => {
              if (!size) return
              addItem(product.id, color.id, size)
              onClose()
            }}
          >
            {!size ? 'Select a size' : soldOut ? 'Sold out' : 'Add to bag'}
          </button>

          <dl className="detail-specs">
            <div>
              <dt>Fabric</dt>
              <dd>{product.fabric}</dd>
            </div>
            <div>
              <dt>Weight</dt>
              <dd>{product.gsm}</dd>
            </div>
            <div>
              <dt>Fit</dt>
              <dd>{product.fit}</dd>
            </div>
            <div>
              <dt>Branding</dt>
              <dd>{product.branding}</dd>
            </div>
            <div>
              <dt>Care</dt>
              <dd>{product.care}</dd>
            </div>
          </dl>
          <details className="detail-guide">
            <summary>Size guide</summary>
            <SizeGuide productId={product.id} />
          </details>
          <p className="detail-ship">Standard shipping is $8, free on orders $125+. Ships to the US and Canada.</p>
        </div>
      </div>
    </div>
  )
}
