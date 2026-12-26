'use client'

import type { ReactNode } from 'react'
import { BagDrawer } from './BagDrawer'
import { Checkout } from './Checkout'
import { Header } from './Header'

export function StoreShell({ children }: { children: ReactNode }) {
  return (
    <div className="app">
      <Header />
      <main className="page-main">{children}</main>
      <footer className="site-footer">
        <img src="/brand/wordmark-charcoal.svg" alt="Exact Bite" />
        <nav className="footer-links" aria-label="Store">
          <a href="/">Shop</a>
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
