import type { ReactNode } from 'react'
import '../src/index.css'
import { Providers } from './providers'

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="description" content="Exact Bite Capsule 01 — heavyweight essentials. Shop the hoodie, sweatpants, knit, and beanie." />
        <meta property="og:title" content="Exact Bite" />
        <meta property="og:image" content="/og.jpg" />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="preload" as="image" type="image/webp" imageSrcSet="/products/hero/hoodie-forest-rot-front-800.webp 800w, /products/hero/hoodie-forest-rot-front-1200.webp 1200w, /products/hero/hoodie-forest-rot-front-1600.webp 1600w" imageSizes="(max-width: 900px) 100vw, 50vw" fetchPriority="high" />
        <link rel="icon" href="/favicon.svg" />
        <title>Exact Bite · Capsule 01</title>
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
