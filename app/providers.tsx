'use client'

import type { ReactNode } from 'react'
import { BagProvider } from '../src/store/bag'
import { CatalogProvider } from '../src/store/catalog'

export function Providers({ children }: { children: ReactNode }) {
  return (
    <CatalogProvider>
      <BagProvider>{children}</BagProvider>
    </CatalogProvider>
  )
}
