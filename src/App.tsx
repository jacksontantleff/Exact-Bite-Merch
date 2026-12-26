'use client'

import { useState } from 'react'
import { BagDrawer } from './components/BagDrawer'
import { BundleBar } from './components/BundleBar'
import { Capsule } from './components/Capsule'
import { Checkout } from './components/Checkout'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { ProductDetail } from './components/ProductDetail'
import { Specs } from './components/Specs'
import type { ProductId } from './data/catalog'

export default function App() {
  const [detail, setDetail] = useState<{ productId: ProductId; colorId: string } | null>(null)

  return (
    <div className="app" id="top">
      <Header />
      <main>
        <Hero />
        <Capsule onOpen={(productId, colorId) => setDetail({ productId, colorId })} />
        <BundleBar />
        <Specs />
      </main>
      <footer className="site-footer">
        <img src="/brand/wordmark-charcoal.svg" alt="Exact Bite" />
        <p>Capsule 01 · shop.exactbite.com · @exactbitehq</p>
        <nav className="footer-links" aria-label="Store">
          <a href="/order/lookup">Order lookup</a>
          <a href="/shipping">Shipping & Returns</a>
          <a href="/faq">FAQ</a>
          <a href="/contact">Contact</a>
        </nav>
      </footer>
      {detail && (
        <ProductDetail
          key={detail.productId}
          productId={detail.productId}
          initialColorId={detail.colorId}
          onClose={() => setDetail(null)}
        />
      )}
      <BagDrawer />
      <Checkout />
    </div>
  )
}
