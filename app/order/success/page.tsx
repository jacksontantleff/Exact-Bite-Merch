'use client'

import { useEffect, useState } from 'react'
import { StoreShell } from '../../../src/components/StoreShell'
import { formatPrice } from '../../../src/data/catalog'
import { useBag } from '../../../src/store/bag'

type Receipt = {
  orderNumber: string
  email: string | null
  paymentStatus: string
  fulfillmentStatus: string
  items: Array<{ name: string; colorName: string; size: string; qty: number; unitPriceCents: number }>
  subtotalCents: number
  discountCents: number
  shippingCents: number
  totalCents: number
  trackingUrl: string | null
  trackingNumber: string | null
  carrier: string | null
}

export default function SuccessPage() {
  const { clearBag } = useBag()
  const [order, setOrder] = useState<Receipt | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    const sessionId = new URLSearchParams(window.location.search).get('session_id')
    if (!sessionId) {
      setError('Missing checkout session.')
      return
    }
    fetch(`/api/orders/by-session/${encodeURIComponent(sessionId)}`)
      .then(async (response) => {
        const body = (await response.json()) as { order?: Receipt; error?: string }
        if (!response.ok || !body.order) throw new Error(body.error || 'Order not found.')
        setOrder(body.order)
        if (body.order.paymentStatus === 'paid') clearBag()
      })
      .catch((err: unknown) => setError(err instanceof Error ? err.message : 'Order not found.'))
  }, [clearBag])

  return (
    <StoreShell>
      <section className="page-card">
        <p className="eyebrow">Order</p>
        <h1>{order?.paymentStatus === 'paid' ? 'Thank you.' : 'Confirming your order.'}</h1>
        {error && <p className="form-error">{error}</p>}
        {order && (
          <>
            <p>
              {order.orderNumber}
              {order.email ? ` · ${order.email}` : ''}
            </p>
            <ul className="receipt-list">
              {order.items.map((item) => (
                <li key={`${item.name}-${item.size}-${item.colorName}`}>
                  <span>
                    {item.name} · {item.colorName} · {item.size} × {item.qty}
                  </span>
                  <strong>{formatPrice((item.unitPriceCents * item.qty) / 100)}</strong>
                </li>
              ))}
            </ul>
            <div className="totals">
              <span>Total</span>
              <strong>{formatPrice(order.totalCents / 100)}</strong>
            </div>
            <p>
              Fulfillment: {order.fulfillmentStatus.replaceAll('_', ' ')}
              {order.trackingNumber ? ` · ${order.carrier ?? 'Carrier'} ${order.trackingNumber}` : ''}
            </p>
            {order.trackingUrl?.startsWith('https://') && (
              <p>
                <a href={order.trackingUrl}>Track shipment</a>
              </p>
            )}
            <p>
              <a href={`/order/lookup`}>Look up this order later</a>
            </p>
          </>
        )}
      </section>
    </StoreShell>
  )
}
