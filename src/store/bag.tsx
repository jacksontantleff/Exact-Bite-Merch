'use client'

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { BUNDLE_DISCOUNT, getColor, getProduct, type Look, type ProductId } from '../data/catalog'
import { useCatalog } from './catalog'

export type BagLine = {
  key: string
  productId: ProductId
  colorId: string
  size: string
  qty: number
  lookId?: string
}

type BagContextValue = {
  lines: BagLine[]
  count: number
  subtotal: number
  bundleSavings: number
  shipping: number
  total: number
  bagOpen: boolean
  checkoutOpen: boolean
  checkoutReady: boolean
  checkoutOpenAllowed: boolean
  openBag: () => void
  closeBag: () => void
  openCheckout: () => void
  closeCheckout: () => void
  addItem: (productId: ProductId, colorId: string, size: string, qty?: number) => void
  addLook: (look: Look, sizes: Record<string, string>) => void
  setQty: (key: string, qty: number) => void
  removeLine: (key: string) => void
  clearBag: () => void
}

const BagContext = createContext<BagContextValue | null>(null)
const STORAGE_KEY = 'exact-bite-bag'

function lineKey(productId: ProductId, colorId: string, size: string, lookId?: string) {
  return [productId, colorId, size, lookId ?? 'single'].join(':')
}

export function BagProvider({ children }: { children: ReactNode }) {
  const catalog = useCatalog()
  const [lines, setLines] = useState<BagLine[]>([])
  const [hydrated, setHydrated] = useState(false)
  const [bagOpen, setBagOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [checkoutReady, setCheckoutReady] = useState(false)
  const [checkoutOpenAllowed, setCheckoutOpenAllowed] = useState(false)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) setLines(JSON.parse(saved) as BagLine[])
    } catch {
      setLines([])
    }
    setHydrated(true)
    if (new URLSearchParams(window.location.search).get('bag') === '1') setBagOpen(true)
  }, [])

  useEffect(() => {
    let cancelled = false
    fetch('/api/checkout')
      .then((response) => response.json())
      .then((body: { mode?: string }) => {
        if (!cancelled) setCheckoutOpenAllowed(body.mode === 'stripe')
      })
      .catch(() => {
        if (!cancelled) setCheckoutOpenAllowed(false)
      })
      .finally(() => {
        if (!cancelled) setCheckoutReady(true)
      })
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    if (!hydrated) return
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lines))
  }, [hydrated, lines])

  const totals = useMemo(() => {
    const subtotal = lines.reduce((sum, line) => sum + catalog.priceFor(line.productId) * line.qty, 0)
    const lookIds = [...new Set(lines.map((line) => line.lookId).filter(Boolean))] as string[]
    let bundleSavings = 0
    for (const lookId of lookIds) {
      const lookLines = lines.filter((line) => line.lookId === lookId)
      const complete = lookLines.length >= 3 && lookLines.every((line) => line.qty >= 1)
      if (!complete) continue
      const sets = Math.min(...lookLines.map((line) => line.qty))
      const setPrice = lookLines.reduce((sum, line) => sum + catalog.priceFor(line.productId), 0)
      bundleSavings += setPrice * BUNDLE_DISCOUNT * sets
    }
    bundleSavings = Math.round(bundleSavings * 100) / 100
    const merchandise = Math.round((subtotal - bundleSavings) * 100) / 100
    const shipping = merchandise >= 125 ? 0 : lines.length ? 8 : 0
    return {
      subtotal: Math.round(subtotal * 100) / 100,
      bundleSavings,
      shipping,
      total: Math.round((merchandise + shipping) * 100) / 100,
    }
  }, [catalog, lines])

  const count = lines.reduce((sum, line) => sum + line.qty, 0)

  const value: BagContextValue = {
    lines,
    count,
    ...totals,
    bagOpen,
    checkoutOpen,
    checkoutReady,
    checkoutOpenAllowed,
    openBag: () => setBagOpen(true),
    closeBag: () => setBagOpen(false),
    openCheckout: () => {
      if (!checkoutOpenAllowed) return
      setBagOpen(false)
      setCheckoutOpen(true)
    },
    closeCheckout: () => setCheckoutOpen(false),
    addItem: (productId, colorId, size, qty = 1) => {
      if (catalog.soldOut(productId, colorId, size)) return
      const key = lineKey(productId, colorId, size)
      setLines((current) => {
        const existing = current.find((line) => line.key === key)
        if (existing) {
          return current.map((line) => (line.key === key ? { ...line, qty: line.qty + qty } : line))
        }
        return [...current, { key, productId, colorId, size, qty }]
      })
      setBagOpen(true)
    },
    addLook: (look, sizes) => {
      setLines((current) => {
        let next = [...current]
        for (const piece of look.pieces) {
          const size = sizes[piece.productId]
          if (!size || catalog.soldOut(piece.productId, piece.colorId, size)) continue
          const key = lineKey(piece.productId, piece.colorId, size, look.id)
          const existing = next.find((line) => line.key === key)
          if (existing) {
            next = next.map((line) => (line.key === key ? { ...line, qty: line.qty + 1 } : line))
          } else {
            next.push({
              key,
              productId: piece.productId,
              colorId: piece.colorId,
              size,
              qty: 1,
              lookId: look.id,
            })
          }
        }
        return next
      })
      setBagOpen(true)
    },
    setQty: (key, qty) => {
      setLines((current) =>
        qty <= 0 ? current.filter((line) => line.key !== key) : current.map((line) => (line.key === key ? { ...line, qty } : line)),
      )
    },
    removeLine: (key) => setLines((current) => current.filter((line) => line.key !== key)),
    clearBag: () => setLines([]),
  }

  return <BagContext.Provider value={value}>{children}</BagContext.Provider>
}

export function useBag() {
  const value = useContext(BagContext)
  if (!value) throw new Error('useBag must be used within BagProvider')
  return value
}

export function lineLabel(line: BagLine) {
  const product = getProduct(line.productId)
  const color = getColor(product, line.colorId)
  return `${product.name} · ${color.name} · ${line.size}`
}
