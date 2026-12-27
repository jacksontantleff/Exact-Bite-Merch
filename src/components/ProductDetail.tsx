'use client'

import { useEffect, useState } from 'react'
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
  const [showAlt, setShowAlt] = useState(false)
  const color = getColor(product, colorId)
  const soldOut = size ? catalog.soldOut(product.id, color.id, size) : false
  const activeSrc = showAlt && color.altImage ? color.altImage : color.image

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  return (
    <div className="detail-overlay" role="dialog" aria-modal="true" aria-label={product.name}>
      <button className="detail-scrim" type="button" aria-label="Close details" onClick={onClose} />
      <div className="detail-panel">
        <button className="detail-close" type="button" onClick={onClose} aria-label="Close details">
          ×
        </button>
        <div className="detail-media">
          <img src={activeSrc} alt={`${product.name} in ${color.name} with the Exact Bite mark`} />
          {color.altImage && (
            <div style={{ display: 'flex', gap: '8px', marginTop: '10px', justifyContent: 'center' }}>
              <button
                type="button"
                onClick={() => setShowAlt(false)}
                style={{
                  padding: '6px 14px',
                  fontSize: '12px',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  borderRadius: '999px',
                  border: '1px solid #1B3B2B',
                  background: !showAlt ? '#1B3B2B' : 'transparent',
                  color: !showAlt ? '#F4F1EA' : '#1B3B2B',
                  cursor: 'pointer',
                }}
              >
                {color.primaryView ?? 'Back'} View
              </button>
              <button
                type="button"
                onClick={() => setShowAlt(true)}
                style={{
                  padding: '6px 14px',
                  fontSize: '12px',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  borderRadius: '999px',
                  border: '1px solid #1B3B2B',
                  background: showAlt ? '#1B3B2B' : 'transparent',
                  color: showAlt ? '#F4F1EA' : '#1B3B2B',
                  cursor: 'pointer',
                }}
              >
                {color.altView ?? 'Front'} View
              </button>
            </div>
          )}
          <div className="detail-thumbs" aria-label="Colorways">
            {product.colors.map((item) => (
              <button
                key={item.id}
                type="button"
                className={item.id === color.id ? 'is-active' : ''}
                onClick={() => setColorId(item.id)}
                aria-label={item.name}
              >
                <img src={item.image} alt="" />
              </button>
            ))}
          </div>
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
                onClick={() => setColorId(item.id)}
              />
            ))}
          </div>

          <p className="eyebrow detail-size-label">Size</p>
          <div className={`size-row ${product.sizes.length === 1 ? 'is-os' : ''}`}>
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
              <dt>Cloth</dt>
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
              <dt>Mark</dt>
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
