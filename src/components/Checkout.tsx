'use client'

import { useEffect, useState, type FormEvent } from 'react'
import { formatPrice, getColor, getProduct } from '../data/catalog'
import { useBag } from '../store/bag'
import { useCatalog } from '../store/catalog'

export function Checkout() {
  const { checkoutOpen, closeCheckout, lines, subtotal, bundleSavings, shipping, total, checkoutOpenAllowed } = useBag()
  const catalog = useCatalog()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!checkoutOpen) return
    if (!checkoutOpenAllowed) closeCheckout()
  }, [checkoutOpen, checkoutOpenAllowed, closeCheckout])

  const startCheckout = async (event?: FormEvent) => {
    event?.preventDefault()
    if (!checkoutOpenAllowed) {
      setError('Checkout is paused until Stripe is connected')
      return
    }
    if (lines.length === 0) {
      setError('Add a piece before checkout.')
      return
    }
    setBusy(true)
    setError('')
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          lines: lines.map((line) => ({
            productId: line.productId,
            colorId: line.colorId,
            size: line.size,
            qty: line.qty,
            lookId: line.lookId,
          })),
        }),
      })
      const body = (await response.json()) as { url?: string; error?: string }
      if (!response.ok || !body.url) throw new Error(body.error || 'Checkout failed.')
      window.location.href = body.url
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Checkout failed.')
      setBusy(false)
    }
  }

  if (!checkoutOpen || !checkoutOpenAllowed) return null

  return (
    <div className="checkout-layer">
      <button className="scrim is-open" type="button" aria-label="Close checkout" onClick={closeCheckout} />
      <section className="checkout-panel" role="dialog" aria-labelledby="checkout-title">
        <div className="drawer-head">
          <h2 id="checkout-title">Checkout</h2>
          <button type="button" onClick={closeCheckout} aria-label="Close checkout">
            ×
          </button>
        </div>

        <form className="checkout-form" onSubmit={startCheckout}>
          <p>Pay with card, Apple Pay, or Link on the next screen. Shipping is collected there.</p>
          <ul>
            {lines.map((line) => {
              const product = getProduct(line.productId)
              const color = getColor(product, line.colorId)
              return (
                <li key={line.key}>
                  {product.name} · {color.name} · {line.size} × {line.qty}
                  <strong>{formatPrice(catalog.priceFor(line.productId) * line.qty)}</strong>
                </li>
              )
            })}
          </ul>

          {error && <p className="form-error">{error}</p>}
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
            <strong>{shipping === 0 ? 'Free' : formatPrice(shipping)}</strong>
          </div>
          <div className="totals">
            <span>Total</span>
            <strong>{formatPrice(total)}</strong>
          </div>
          <button className="solid-btn" type="submit" disabled={busy || lines.length === 0}>
            {busy ? 'Starting checkout…' : 'Continue to payment'}
          </button>
        </form>
      </section>
    </div>
  )
}
