'use client'

import { useEffect, useMemo, useState } from 'react'

type AdminOrder = {
  id: string
  orderNumber: string
  email: string | null
  name: string | null
  paymentStatus: string
  fulfillmentStatus: string
  fulfillmentOrderId: string | null
  fulfillmentError: string | null
  trackingUrl: string | null
  trackingNumber: string | null
  totalCents: number
  createdAt: string
}

type Variant = {
  id: string
  sku: string
  colorName: string
  size: string
  stockQty: number
  active: boolean
  fulfillmentVariantId: string | null
}

type Product = {
  id: string
  title: string
  priceCents: number
  active: boolean
  variants: Variant[]
}

const TOKEN_KEY = 'exact-bite-admin-token'

export default function AdminPage() {
  const [token, setToken] = useState('')
  const [unlocked, setUnlocked] = useState(false)
  const [error, setError] = useState('')
  const [orders, setOrders] = useState<AdminOrder[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [autoConfirm, setAutoConfirm] = useState(false)
  const [printfulConfigured, setPrintfulConfigured] = useState(false)
  const [stripeConfigured, setStripeConfigured] = useState(false)
  const [filter, setFilter] = useState('')
  const [syncNote, setSyncNote] = useState('')

  const headers = useMemo(() => {
    const next: Record<string, string> = { 'content-type': 'application/json' }
    if (token) next.authorization = `Bearer ${token}`
    return next
  }, [token])

  const load = async (authToken = token) => {
    const auth = authToken ? { authorization: `Bearer ${authToken}` } : undefined
    const session = await fetch('/api/admin/session', { headers: auth })
    if (!session.ok) {
      setUnlocked(false)
      return false
    }
    const [orderRes, catalogRes, settingsRes] = await Promise.all([
      fetch('/api/admin/orders', { headers: auth }),
      fetch('/api/admin/catalog', { headers: auth }),
      fetch('/api/admin/settings', { headers: auth }),
    ])
    if (!orderRes.ok || !catalogRes.ok || !settingsRes.ok) {
      setUnlocked(false)
      setError('Admin token required.')
      return false
    }
    const orderBody = (await orderRes.json()) as { orders: AdminOrder[] }
    const catalogBody = (await catalogRes.json()) as { products: Product[] }
    const settings = (await settingsRes.json()) as {
      autoConfirmFulfillment: boolean
      printfulConfigured: boolean
      stripeConfigured: boolean
    }
    setOrders(orderBody.orders)
    setProducts(catalogBody.products)
    setAutoConfirm(settings.autoConfirmFulfillment)
    setPrintfulConfigured(settings.printfulConfigured)
    setStripeConfigured(settings.stripeConfigured)
    setUnlocked(true)
    setError('')
    return true
  }

  useEffect(() => {
    const saved = sessionStorage.getItem(TOKEN_KEY) ?? ''
    setToken(saved)
    load(saved).catch(() => setError('Could not open admin.'))
    // Initial unlock check only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const visibleOrders = orders.filter((order) => {
    const haystack = `${order.orderNumber} ${order.email ?? ''} ${order.fulfillmentStatus}`.toLowerCase()
    return haystack.includes(filter.toLowerCase())
  })

  if (!unlocked) {
    return (
      <main className="page-main">
        <section className="page-card">
          <h1>Admin</h1>
          <p>Enter the admin token from the store Secrets card.</p>
          <form
            className="checkout-form"
            onSubmit={(event) => {
              event.preventDefault()
              sessionStorage.setItem(TOKEN_KEY, token)
              load(token).catch(() => setError('Could not open admin.'))
            }}
          >
            <label>
              Admin token
              <input value={token} onChange={(event) => setToken(event.target.value)} autoComplete="off" />
            </label>
            {error && <p className="form-error">{error}</p>}
            <button className="solid-btn" type="submit">
              Open admin
            </button>
          </form>
        </section>
      </main>
    )
  }

  return (
    <main className="page-main admin-page">
      <section className="page-card">
        <p className="eyebrow">Exact Bite</p>
        <h1>Admin</h1>
        <p>
          Stripe {stripeConfigured ? 'connected' : 'key pending'} · Printful {printfulConfigured ? 'connected' : 'key pending'}
        </p>
        <a
          href="/api/admin/orders/export"
          onClick={(event) => {
            if (!token) return
            event.preventDefault()
            fetch('/api/admin/orders/export', { headers: { authorization: `Bearer ${token}` } })
              .then((response) => response.blob())
              .then((blob) => {
                const url = URL.createObjectURL(blob)
                const link = document.createElement('a')
                link.href = url
                link.download = 'exact-bite-orders.csv'
                link.click()
                URL.revokeObjectURL(url)
              })
          }}
        >
          Export orders CSV
        </a>
      </section>

      <section className="page-card">
        <h2>Fulfillment & Printful Sync</h2>
        <label className="toggle-row">
          <input
            type="checkbox"
            checked={autoConfirm}
            onChange={async (event) => {
              const next = event.target.checked
              setAutoConfirm(next)
              await fetch('/api/admin/settings', {
                method: 'PATCH',
                headers,
                body: JSON.stringify({ autoConfirmFulfillment: next }),
              })
            }}
          />
          Auto-Confirm Printful Orders (Full Autopilot)
        </label>
        <p>Off keeps the first Printful orders as drafts so they can be checked before production starts.</p>
        <button
          className="solid-btn"
          type="button"
          onClick={async () => {
            setSyncNote('Syncing…')
            const response = await fetch('/api/admin/printful/sync', { method: 'POST', headers })
            const body = (await response.json()) as { matched?: number; error?: string; products?: Product[] }
            if (!response.ok) {
              setSyncNote(body.error || 'Sync failed.')
              return
            }
            if (body.products) setProducts(body.products)
            setSyncNote(`Matched ${body.matched ?? 0} variants by SKU.`)
          }}
        >
          Sync Variants from Printful
        </button>
        {syncNote && <p>{syncNote}</p>}
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>SKU</th>
                <th>Stock</th>
                <th>Printful Sync Variant ID</th>
              </tr>
            </thead>
            <tbody>
              {products.flatMap((product) =>
                product.variants.map((variant) => (
                  <tr key={variant.id}>
                    <td>{variant.sku}</td>
                    <td>
                      <input
                        defaultValue={variant.stockQty}
                        inputMode="numeric"
                        onBlur={async (event) => {
                          await fetch('/api/admin/catalog', {
                            method: 'PATCH',
                            headers,
                            body: JSON.stringify({ variantId: variant.id, stockQty: Number(event.target.value) }),
                          })
                        }}
                      />
                    </td>
                    <td>
                      <input
                        defaultValue={variant.fulfillmentVariantId ?? ''}
                        onBlur={async (event) => {
                          await fetch('/api/admin/catalog', {
                            method: 'PATCH',
                            headers,
                            body: JSON.stringify({
                              variantId: variant.id,
                              fulfillmentVariantId: event.target.value,
                            }),
                          })
                        }}
                      />
                    </td>
                  </tr>
                )),
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="page-card">
        <h2>Prices</h2>
        {products.map((product) => (
          <label key={product.id} className="price-row">
            {product.title}
            <input
              defaultValue={(product.priceCents / 100).toFixed(2)}
              onBlur={async (event) => {
                await fetch('/api/admin/catalog', {
                  method: 'PATCH',
                  headers,
                  body: JSON.stringify({
                    productId: product.id,
                    priceCents: Math.round(Number(event.target.value) * 100),
                  }),
                })
              }}
            />
            <button
              type="button"
              onClick={async () => {
                await fetch('/api/admin/catalog', {
                  method: 'PATCH',
                  headers,
                  body: JSON.stringify({ productId: product.id, active: !product.active }),
                })
                await load()
              }}
            >
              {product.active ? 'Mark sold out' : 'Make available'}
            </button>
          </label>
        ))}
      </section>

      <section className="page-card">
        <h2>Orders</h2>
        <input value={filter} onChange={(event) => setFilter(event.target.value)} placeholder="Filter orders" />
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order</th>
                <th>Payment</th>
                <th>Printful</th>
                <th>Tracking</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {visibleOrders.map((order) => (
                <tr key={order.id}>
                  <td>
                    {order.orderNumber}
                    <small>
                      {order.email} · ${(order.totalCents / 100).toFixed(2)}
                    </small>
                  </td>
                  <td>{order.paymentStatus}</td>
                  <td>
                    {order.fulfillmentStatus}
                    {order.fulfillmentOrderId ? ` · ${order.fulfillmentOrderId}` : ''}
                    {order.fulfillmentError ? <small>{order.fulfillmentError}</small> : null}
                  </td>
                  <td>
                    {order.trackingUrl?.startsWith('https://') ? (
                      <a href={order.trackingUrl}>{order.trackingNumber || 'Track'}</a>
                    ) : (
                      order.trackingNumber || '—'
                    )}
                  </td>
                  <td>
                    <button
                      type="button"
                      onClick={async () => {
                        await fetch(`/api/admin/orders/${order.id}/retry`, { method: 'POST', headers })
                        await load()
                      }}
                    >
                      Retry Fulfillment
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  )
}
