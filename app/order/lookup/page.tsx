'use client'

import { useState, type FormEvent } from 'react'
import { StoreShell } from '../../../src/components/StoreShell'
import { formatPrice } from '../../../src/data/catalog'

type Receipt = {
  orderNumber: string
  paymentStatus: string
  fulfillmentStatus: string
  items: Array<{ name: string; colorName: string; size: string; qty: number }>
  totalCents: number
  trackingUrl: string | null
  trackingNumber: string | null
  carrier: string | null
}

export default function LookupPage() {
  const [orderNumber, setOrderNumber] = useState('')
  const [email, setEmail] = useState('')
  const [order, setOrder] = useState<Receipt | null>(null)
  const [error, setError] = useState('')

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setError('')
    setOrder(null)
    const response = await fetch('/api/orders/lookup', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ orderNumber, email }),
    })
    const body = (await response.json()) as { order?: Receipt; error?: string }
    if (!response.ok || !body.order) {
      setError(body.error || 'No order found.')
      return
    }
    setOrder(body.order)
  }

  return (
    <StoreShell>
      <section className="page-card">
        <p className="eyebrow">Orders</p>
        <h1>Order lookup</h1>
        <form className="checkout-form" onSubmit={onSubmit}>
          <label>
            Order number
            <input value={orderNumber} onChange={(event) => setOrderNumber(event.target.value)} placeholder="EB-1001" required />
          </label>
          <label>
            Email
            <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
          </label>
          {error && <p className="form-error">{error}</p>}
          <button className="solid-btn" type="submit">
            Find order
          </button>
        </form>
        {order && (
          <div className="lookup-result">
            <h2>{order.orderNumber}</h2>
            <p>
              {order.paymentStatus} · {order.fulfillmentStatus.replaceAll('_', ' ')} · {formatPrice(order.totalCents / 100)}
            </p>
            <ul>
              {order.items.map((item) => (
                <li key={`${item.name}-${item.size}`}>
                  {item.name} · {item.colorName} · {item.size} × {item.qty}
                </li>
              ))}
            </ul>
            {order.trackingNumber ? (
              <p>
                {order.carrier ?? 'Carrier'} {order.trackingNumber}{' '}
                {order.trackingUrl?.startsWith('https://') && <a href={order.trackingUrl}>Track shipment</a>}
              </p>
            ) : (
              <p>Tracking appears here as soon as the piece ships.</p>
            )}
          </div>
        )}
      </section>
    </StoreShell>
  )
}
