import { useEffect, useMemo, useRef, useState } from 'react'
import { formatPrice, getColor, products, type ProductId } from '../data/catalog'
import { useBag } from '../store/bag'
import { useCatalog } from '../store/catalog'
import { StudioCanvas } from '../three/StudioCanvas'
import { SizeGuide } from './SizeGuide'

export function Studio({
  productId,
  onProductChange,
}: {
  productId: ProductId
  onProductChange: (id: ProductId) => void
}) {
  const { addItem } = useBag()
  const catalog = useCatalog()
  const product = products.find((item) => item.id === productId) ?? products[0]
  const [colorId, setColorId] = useState(product.defaultColor)
  const [size, setSize] = useState<string | null>(product.sizes.includes('L') ? 'L' : product.sizes[0])
  const [openPanel, setOpenPanel] = useState<'fit' | 'ship' | null>('fit')
  const [stageReady, setStageReady] = useState(false)
  const stageRef = useRef<HTMLDivElement>(null)

  const color = useMemo(() => getColor(product, colorId), [product, colorId])

  useEffect(() => {
    const node = stageRef.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setStageReady(true)
      },
      { rootMargin: '240px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const selectProduct = (id: ProductId) => {
    const next = products.find((item) => item.id === id) ?? products[0]
    onProductChange(next.id)
    setColorId(next.defaultColor)
    setSize(next.sizes.includes('L') ? 'L' : next.sizes[0])
  }

  return (
    <section className="studio" id="studio">
      <div className="studio-stage">
        <div className="studio-meta">
          <p>Capsule 01</p>
          <h2>{product.name}</h2>
          <strong>{formatPrice(catalog.priceFor(product.id))}</strong>
        </div>
        <div className="studio-canvas" ref={stageRef} aria-label={`${product.name} 3D studio`}>
          {stageReady ? (
            <StudioCanvas productId={product.id} color={color.hex} />
          ) : (
            <img className="studio-fallback" src={color.image} alt={product.name} />
          )}
          <span className="drag-hint">Drag to rotate</span>
        </div>
        <div className="studio-thumbs">
          {products.map((item) => {
            const thumb = getColor(item, item.id === product.id ? colorId : item.defaultColor)
            return (
              <button
                key={item.id}
                type="button"
                className={item.id === product.id ? 'is-active' : ''}
                onClick={() => selectProduct(item.id)}
                aria-label={item.name}
              >
                <img src={thumb.image} alt="" />
              </button>
            )
          })}
        </div>
      </div>

      <aside className="studio-panel">
        <p className="eyebrow">Colorway</p>
        <div className="swatches">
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
        <p className="color-name">{color.name}</p>

        <p className="eyebrow">Size</p>
        <div className={`size-grid ${product.sizes.length === 1 ? 'is-os' : ''}`}>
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
          disabled={!size || catalog.soldOut(product.id, color.id, size)}
          onClick={() => {
            if (!size) return
            addItem(product.id, color.id, size)
          }}
        >
          {!size ? 'Select a size' : catalog.soldOut(product.id, color.id, size) ? 'Sold out' : 'Add to bag'}
        </button>

        <details open={openPanel === 'fit'} onToggle={(event) => setOpenPanel(event.currentTarget.open ? 'fit' : null)}>
          <summary>Size & Fit</summary>
          <p>{product.fabric}. {product.gsm}. {product.fit}. {product.branding}.</p>
          <SizeGuide productId={product.id} />
        </details>
        <details>
          <summary>Fabric & Care</summary>
          <p>{product.care}</p>
        </details>
        <details open={openPanel === 'ship'} onToggle={(event) => setOpenPanel(event.currentTarget.open ? 'ship' : null)}>
          <summary>Shipping</summary>
          <p>Standard shipping is $8, and free on orders $125+. US and Canada, typically 3–5 business days after the piece is made.</p>
        </details>
      </aside>
    </section>
  )
}
