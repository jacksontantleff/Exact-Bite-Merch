'use client'

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { products, type ProductId } from '../data/catalog'

export type LiveVariant = {
  sku: string
  colorId: string
  size: string
  priceCents: number
  stockQty: number
  active: boolean
}

type CatalogContextValue = {
  ready: boolean
  priceFor: (productId: ProductId) => number
  variantFor: (productId: ProductId, colorId: string, size: string) => LiveVariant | null
  soldOut: (productId: ProductId, colorId: string, size: string) => boolean
}

const CatalogContext = createContext<CatalogContextValue | null>(null)

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [variants, setVariants] = useState<Record<string, LiveVariant[]>>({})
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let cancelled = false
    fetch('/api/catalog')
      .then((response) => response.json())
      .then((body: { products?: Array<{ id: string; variants: LiveVariant[] }> }) => {
        if (cancelled || !body.products) return
        const next: Record<string, LiveVariant[]> = {}
        for (const product of body.products) next[product.id] = product.variants
        setVariants(next)
      })
      .catch(() => undefined)
      .finally(() => {
        if (!cancelled) setReady(true)
      })
    return () => {
      cancelled = true
    }
  }, [])

  const value = useMemo<CatalogContextValue>(() => {
    const variantFor = (productId: ProductId, colorId: string, size: string) => {
      const matches = variants[productId]?.filter((variant) => variant.colorId === colorId && variant.size === size) ?? []
      return matches.find((variant) => variant.active) ?? matches[0] ?? null
    }
    return {
      ready,
      priceFor: (productId) => {
        const live = variants[productId]?.find((variant) => variant.active)?.priceCents
        if (live != null) return live / 100
        return products.find((product) => product.id === productId)?.price ?? 0
      },
      variantFor,
      soldOut: (productId, colorId, size) => {
        const variant = variantFor(productId, colorId, size)
        if (!variant) return false
        return !variant.active || variant.stockQty <= 0
      },
    }
  }, [ready, variants])

  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>
}

export function useCatalog() {
  const value = useContext(CatalogContext)
  if (!value) throw new Error('useCatalog must be used within CatalogProvider')
  return value
}
