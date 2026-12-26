export type ProductId = 'hoodie' | 'pants' | 'sweater' | 'beanie'

export type Colorway = {
  id: string
  name: string
  hex: string
  image: string
}

export type Product = {
  id: ProductId
  name: string
  price: number
  defaultColor: string
  sizes: string[]
  colors: Colorway[]
  fabric: string
  gsm: string
  fit: string
  care: string
  branding: string
}

export type LookPiece = {
  productId: ProductId
  colorId: string
  pin: { x: number; y: number }
}

export type Look = {
  id: string
  index: string
  name: string
  image: string
  pieces: LookPiece[]
}

export type SizeGuide = {
  columns: string[]
  rows: string[][]
}

export const BUNDLE_DISCOUNT = 0.1

const APPAREL_SIZES = ['S', 'M', 'L', 'XL', 'XXL']

export const products: Product[] = [
  {
    id: 'hoodie',
    name: 'Boxy Heavyweight Hoodie',
    price: 74,
    defaultColor: 'ivy',
    sizes: APPAREL_SIZES,
    colors: [
      { id: 'ivy', name: 'Ivy Green', hex: '#1B3B2B', image: '/products/hoodie-ivy-branded.jpg' },
      { id: 'black', name: 'Vintage Black', hex: '#2A2A2C', image: '/products/hoodie-black-branded.jpg' },
      { id: 'cream', name: 'Warm Cream', hex: '#F3EFE6', image: '/products/hoodie-cream-branded.jpg' },
    ],
    fabric: 'Garment-dyed heavyweight fleece',
    gsm: '14 oz · ~475 GSM',
    fit: 'Drop-shoulder boxy cut, double-lined hood',
    care: 'Wash cold, inside out. Hang dry. Do not iron the mark.',
    branding: 'Tonal minimalist chest wordmark',
  },
  {
    id: 'pants',
    name: 'Wide Relaxed Sweatpants',
    price: 64,
    defaultColor: 'black',
    sizes: APPAREL_SIZES,
    colors: [
      { id: 'black', name: 'Vintage Black', hex: '#2A2A2C', image: '/products/pants-black-branded.jpg' },
      { id: 'charcoal', name: 'Slate Charcoal', hex: '#3C4046', image: '/products/pants-charcoal-branded.jpg' },
      { id: 'ivy', name: 'Ivy Green', hex: '#1B3B2B', image: '/products/pants-ivy-branded.jpg' },
    ],
    fabric: 'Heavyweight fleece with a clean open hem',
    gsm: '14 oz · ~475 GSM',
    fit: 'Wide open-hem drape, sits long over the shoe',
    care: 'Wash cold, inside out. Hang dry.',
    branding: 'Minimalist thigh mark',
  },
  {
    id: 'sweater',
    name: 'Forest Green Knit Sweater',
    price: 72,
    defaultColor: 'forest',
    sizes: APPAREL_SIZES,
    colors: [
      { id: 'forest', name: 'Forest Green', hex: '#1A3F32', image: '/products/sweater-forest-branded.jpg' },
      { id: 'cream', name: 'Warm Cream', hex: '#F3EFE6', image: '/products/sweater-cream-branded.jpg' },
    ],
    fabric: 'Cotton-blend knit with a dry hand',
    gsm: 'Textured cotton-blend knit',
    fit: 'Relaxed crewneck, easy through the body',
    care: 'Hand wash cold or dry clean. Dry flat.',
    branding: 'Subtle cream Exact Bite chest knit',
  },
  {
    id: 'beanie',
    name: 'Heavyweight Waffle Beanie',
    price: 26,
    defaultColor: 'forest',
    sizes: ['OS'],
    colors: [
      { id: 'black', name: 'Vintage Black', hex: '#2A2A2C', image: '/products/beanie-black-branded.jpg' },
      { id: 'cream', name: 'Warm Cream', hex: '#F3EFE6', image: '/products/beanie-cream-branded.jpg' },
      { id: 'forest', name: 'Forest Green', hex: '#1A3F32', image: '/products/beanie-forest-branded.jpg' },
    ],
    fabric: 'Heavy waffle knit with a folded cuff',
    gsm: 'Chunky waffle knit',
    fit: 'Relaxed fisherman body, never a tight skull cap',
    care: 'Hand wash cold. Reshape and dry flat.',
    branding: 'Tonal woven cuff mark',
  },
]

export const looks: Look[] = [
  {
    id: 'studio-morning',
    index: '01',
    name: 'Studio Morning',
    image: '/looks/01-studio-morning.jpg',
    pieces: [
      { productId: 'beanie', colorId: 'cream', pin: { x: 50, y: 9 } },
      { productId: 'hoodie', colorId: 'cream', pin: { x: 50, y: 32 } },
      { productId: 'pants', colorId: 'black', pin: { x: 50, y: 68 } },
    ],
  },
  {
    id: 'after-hours',
    index: '02',
    name: 'After Hours',
    image: '/looks/02-after-hours.jpg',
    pieces: [
      { productId: 'beanie', colorId: 'black', pin: { x: 50, y: 9 } },
      { productId: 'hoodie', colorId: 'black', pin: { x: 50, y: 32 } },
      { productId: 'pants', colorId: 'charcoal', pin: { x: 50, y: 70 } },
    ],
  },
  {
    id: 'off-duty',
    index: '03',
    name: 'Off Duty',
    image: '/looks/03-off-duty.jpg',
    pieces: [
      { productId: 'beanie', colorId: 'forest', pin: { x: 50, y: 9 } },
      { productId: 'hoodie', colorId: 'ivy', pin: { x: 50, y: 32 } },
      { productId: 'pants', colorId: 'ivy', pin: { x: 50, y: 70 } },
    ],
  },
  {
    id: 'everyday-uniform',
    index: '04',
    name: 'Everyday Uniform',
    image: '/looks/04-everyday-uniform.jpg',
    pieces: [
      { productId: 'beanie', colorId: 'cream', pin: { x: 50, y: 9 } },
      { productId: 'sweater', colorId: 'forest', pin: { x: 50, y: 32 } },
      { productId: 'pants', colorId: 'charcoal', pin: { x: 50, y: 70 } },
    ],
  },
]

export const sizeGuides: Record<ProductId, SizeGuide> = {
  hoodie: {
    columns: ['Size', 'Chest', 'Length', 'Sleeve'],
    rows: [
      ['S', '22', '26', '24'],
      ['M', '23.5', '27', '24.5'],
      ['L', '25', '28', '25'],
      ['XL', '26.5', '29', '25.5'],
      ['XXL', '28', '30', '26'],
    ],
  },
  pants: {
    columns: ['Size', 'Waist', 'Inseam', 'Hem'],
    rows: [
      ['S', '14', '30', '10'],
      ['M', '15', '30.5', '10.5'],
      ['L', '16', '31', '11'],
      ['XL', '17', '31.5', '11.5'],
      ['XXL', '18', '32', '12'],
    ],
  },
  sweater: {
    columns: ['Size', 'Chest', 'Length', 'Sleeve'],
    rows: [
      ['S', '21', '25.5', '24'],
      ['M', '22.5', '26.5', '24.5'],
      ['L', '24', '27.5', '25'],
      ['XL', '25.5', '28.5', '25.5'],
      ['XXL', '27', '29.5', '26'],
    ],
  },
  beanie: {
    columns: ['Size', 'Width', 'Height'],
    rows: [['OS', '9', '9.5']],
  },
}

export function formatPrice(amount: number) {
  return `$${amount.toFixed(2)}`
}

export function getProduct(productId: ProductId) {
  const product = products.find((item) => item.id === productId)
  if (!product) throw new Error(`Unknown product: ${productId}`)
  return product
}

export function getColor(product: Product, colorId: string) {
  return product.colors.find((color) => color.id === colorId) ?? product.colors[0]
}

export function defaultSize(product: Product) {
  return product.sizes.includes('L') ? 'L' : product.sizes[0]
}

export function lookSubtotal(look: Look) {
  return look.pieces.reduce((sum, piece) => sum + getProduct(piece.productId).price, 0)
}

export function lookBundlePrice(look: Look) {
  return Math.round(lookSubtotal(look) * (1 - BUNDLE_DISCOUNT) * 100) / 100
}
