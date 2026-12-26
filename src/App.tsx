'use client'

import { useState } from 'react'
import { BagDrawer } from './components/BagDrawer'
import { Capsule } from './components/Capsule'
import { Checkout } from './components/Checkout'
import { Header } from './components/Header'
import { Lookbook } from './components/Lookbook'
import { Specs } from './components/Specs'
import { Studio } from './components/Studio'
import type { ProductId } from './data/catalog'

export default function App() {
  const [productId, setProductId] = useState<ProductId>('hoodie')

  return (
    <div className="app" id="top">
      <Header />
      <main>
        <Lookbook />
        <Capsule onSelect={setProductId} />
        <Studio key={productId} productId={productId} onProductChange={setProductId} />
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
      <BagDrawer />
      <Checkout />
    </div>
  )
}
