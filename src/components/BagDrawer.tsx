import { formatPrice, getColor, getProduct } from '../data/catalog'
import { useBag } from '../store/bag'
import { useCatalog } from '../store/catalog'

export function BagDrawer() {
  const {
    lines,
    bagOpen,
    closeBag,
    setQty,
    removeLine,
    subtotal,
    bundleSavings,
    shipping,
    total,
    openCheckout,
    checkoutReady,
    checkoutOpenAllowed,
  } = useBag()
  const catalog = useCatalog()
  const checkoutPaused = checkoutReady && !checkoutOpenAllowed

  return (
    <>
      <button className={`scrim ${bagOpen ? 'is-open' : ''}`} type="button" aria-label="Close bag" onClick={closeBag} />
      <aside className={`bag-drawer ${bagOpen ? 'is-open' : ''}`} aria-hidden={!bagOpen}>
        <div className="drawer-head">
          <h2>Bag</h2>
          <button type="button" onClick={closeBag} aria-label="Close bag">
            ×
          </button>
        </div>
        {lines.length === 0 ? (
          <p className="empty-bag">Your bag is empty. Start with a look, or a single piece.</p>
        ) : (
          <div className="bag-lines">
            {lines.map((line) => {
              const product = getProduct(line.productId)
              const color = getColor(product, line.colorId)
              return (
                <div className="bag-line" key={line.key}>
                  <img src={color.image} alt="" />
                  <div>
                    <strong>{product.name}</strong>
                    <span>
                      {color.name} · {line.size}
                    </span>
                    <em>{formatPrice(catalog.priceFor(product.id))}</em>
                    <div className="qty-row">
                      <button type="button" onClick={() => setQty(line.key, line.qty - 1)} aria-label="Decrease quantity">
                        −
                      </button>
                      <span>{line.qty}</span>
                      <button type="button" onClick={() => setQty(line.key, line.qty + 1)} aria-label="Increase quantity">
                        +
                      </button>
                      <button className="text-btn" type="button" onClick={() => removeLine(line.key)}>
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
        <div className="drawer-foot">
          <div className="totals">
            <span>Subtotal</span>
            <strong>{formatPrice(subtotal)}</strong>
          </div>
          {bundleSavings > 0 && (
            <div className="totals savings">
              <span>Full-look savings</span>
              <strong>−{formatPrice(bundleSavings)}</strong>
            </div>
          )}
          <div className="totals">
            <span>Shipping</span>
            <strong>{lines.length === 0 ? '—' : shipping === 0 ? 'Free' : formatPrice(shipping)}</strong>
          </div>
          <div className="totals">
            <span>Total</span>
            <strong>{formatPrice(total)}</strong>
          </div>
          {checkoutPaused ? (
            <div className="checkout-soon">
              <strong>Checkout Opening Soon</strong>
              <p>Live orders open as soon as payment processing is active.</p>
            </div>
          ) : (
            <button
              className="solid-btn"
              type="button"
              disabled={lines.length === 0 || !checkoutReady || !checkoutOpenAllowed}
              onClick={openCheckout}
            >
              Checkout
            </button>
          )}
        </div>
      </aside>
    </>
  )
}
