import { useEffect, useMemo, useRef, useState } from 'react'
import {
  defaultSize,
  formatPrice,
  getColor,
  getProduct,
  lookBundlePrice,
  lookSubtotal,
  looks,
  type Look,
} from '../data/catalog'
import { useBag } from '../store/bag'

function wrap(index: number) {
  return (index + looks.length) % looks.length
}

export function Lookbook() {
  const [active, setActive] = useState(0)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [sizes, setSizes] = useState<Record<string, string>>({})
  const [compact, setCompact] = useState(false)
  const dragX = useRef<number | null>(null)
  const dragged = useRef(false)
  const look = looks[active]
  const { addItem, addLook } = useBag()
  const addLookPiece = (productId: string, colorId: string, size: string) => {
    addItem(productId as Look['pieces'][number]['productId'], colorId, size)
  }

  useEffect(() => {
    const update = () => setCompact(window.innerWidth < 700)
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const go = (next: number) => {
    setActive(wrap(next))
    setDrawerOpen(false)
    setSizes({})
  }

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') go(active + 1)
      if (event.key === 'ArrowLeft') go(active - 1)
      if (event.key === 'Escape') setDrawerOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active])

  const ready = useMemo(
    () => look.pieces.every((piece) => Boolean(sizes[piece.productId])),
    [look, sizes],
  )

  const openLook = () => {
    setSizes((current) => {
      const next = { ...current }
      for (const piece of look.pieces) {
        if (!next[piece.productId]) next[piece.productId] = defaultSize(getProduct(piece.productId))
      }
      return next
    })
    setDrawerOpen(true)
  }

  return (
    <section className={`lookbook ${drawerOpen ? 'is-open' : ''}`} id="look">
      <div className="lookbook-copy">
        <h1>Try the Look.</h1>
        <p>Four looks, styled head to toe. Tap a pin to see the piece.</p>
      </div>

      <div
        className="look-stage"
        onPointerDown={(event) => {
          dragX.current = event.clientX
          dragged.current = false
        }}
        onPointerMove={(event) => {
          if (dragX.current == null) return
          if (Math.abs(event.clientX - dragX.current) > 12) dragged.current = true
        }}
        onPointerUp={(event) => {
          if (dragX.current == null) return
          const delta = event.clientX - dragX.current
          dragX.current = null
          if (!dragged.current) return
          if (delta > 40) go(active - 1)
          if (delta < -40) go(active + 1)
        }}
      >
        {looks.map((item, index) => {
          const offset = index - active
          const wrapped = offset > 2 ? offset - looks.length : offset < -2 ? offset + looks.length : offset
          const isCenter = wrapped === 0
          const spread = compact ? 62 : 86
          return (
            <article
              key={item.id}
              className={`look-card ${isCenter ? 'is-center' : ''}`}
              style={{
                transform: `translateX(${wrapped * spread}%) scale(${isCenter ? 1 : 0.82})`,
                opacity: Math.abs(wrapped) > 1 ? 0 : isCenter ? 1 : 0.42,
                filter: isCenter ? 'none' : 'blur(0.4px)',
                zIndex: isCenter ? 3 : 1,
              }}
            >
              <div className="look-figure">
                <img src={item.image} alt={`${item.name} look`} draggable={false} />
                {isCenter &&
                  item.pieces.map((piece) => (
                    <button
                      key={`${item.id}-${piece.productId}`}
                      className="hotspot"
                      type="button"
                      style={{ left: `${piece.pin.x}%`, top: `${piece.pin.y}%` }}
                      aria-label={`View ${getProduct(piece.productId).name}`}
                      onClick={(event) => {
                        event.stopPropagation()
                        openLook()
                      }}
                    >
                      +
                    </button>
                  ))}
                {isCenter && (
                  <button className="view-chip" type="button" onClick={openLook}>
                    VIEW
                  </button>
                )}
              </div>
            </article>
          )
        })}
      </div>

      <div className="look-switcher">
        <button type="button" aria-label="Previous look" onClick={() => go(active - 1)}>
          ←
        </button>
        <div className="look-indexes">
          {looks.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className={index === active ? 'is-active' : ''}
              onClick={() => go(index)}
            >
              {item.index}
            </button>
          ))}
          <span>{look.name}</span>
        </div>
        <button type="button" aria-label="Next look" onClick={() => go(active + 1)}>
          →
        </button>
      </div>

      <LookDrawer
        look={look}
        open={drawerOpen}
        sizes={sizes}
        ready={ready}
        onClose={() => setDrawerOpen(false)}
        onSize={(productId, size) => setSizes((current) => ({ ...current, [productId]: size }))}
        onAdd={() => {
          if (!ready) return
          addLook(look, sizes)
          setDrawerOpen(false)
        }}
        onAddPiece={(productId, colorId, size) => {
          addLookPiece(productId, colorId, size)
        }}
      />
    </section>
  )
}

function LookDrawer({
  look,
  open,
  sizes,
  ready,
  onClose,
  onSize,
  onAdd,
  onAddPiece,
}: {
  look: Look
  open: boolean
  sizes: Record<string, string>
  ready: boolean
  onClose: () => void
  onSize: (productId: string, size: string) => void
  onAdd: () => void
  onAddPiece: (productId: string, colorId: string, size: string) => void
}) {
  return (
    <aside className={`look-drawer ${open ? 'is-open' : ''}`} aria-hidden={!open}>
      <div className="drawer-head">
        <h2>In this look</h2>
        <button type="button" onClick={onClose} aria-label="Close look details">
          ×
        </button>
      </div>
      <div className="drawer-pieces">
        {look.pieces.map((piece) => {
          const product = getProduct(piece.productId)
          const color = getColor(product, piece.colorId)
          return (
            <div className="drawer-piece" key={piece.productId}>
              <img src={color.image} alt="" />
              <div>
                <strong>{product.name}</strong>
                <span>{color.name}</span>
                <em>{formatPrice(product.price)}</em>
                <div className="size-row">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      className={sizes[product.id] === size ? 'is-active' : ''}
                      onClick={() => onSize(product.id, size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
                <button
                  className="text-btn piece-add"
                  type="button"
                  disabled={!sizes[product.id]}
                  onClick={() => {
                    const size = sizes[product.id]
                    if (!size) return
                    onAddPiece(product.id, piece.colorId, size)
                  }}
                >
                  Add to bag
                </button>
              </div>
            </div>
          )
        })}
      </div>
      <div className="drawer-foot">
        <div>
          <span>Complete the look</span>
          <small>Bundle at 10% less than {formatPrice(lookSubtotal(look))}</small>
        </div>
        <strong>{formatPrice(lookBundlePrice(look))}</strong>
        <button className="solid-btn" type="button" disabled={!ready} onClick={onAdd}>
          {ready ? `Add full look — ${formatPrice(lookBundlePrice(look))}` : 'Select a size for each piece'}
        </button>
      </div>
    </aside>
  )
}
