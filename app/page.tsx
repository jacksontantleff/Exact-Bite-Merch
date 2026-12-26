'use client'

import dynamic from 'next/dynamic'

const Store = dynamic(() => import('../src/App'), { ssr: false })

export default function Page() {
  return <Store />
}
