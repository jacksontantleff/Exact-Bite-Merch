export type ProductId = 'hoodie' | 'tee' | 'sweater' | 'pants' | 'beanie' | 'pombeanie'

export type Colorway = {
  id: string
  name: string
  hex: string
  image: string
  altImage?: string
  primaryView?: string
  altView?: string
}

export type Product = {
  id: ProductId
  name: string
  price: number
  defaultColor: string
  sizes: string[]
  colors: Colorway[]
  badges: string[]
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
    price: 72,
    defaultColor: 'forest',
    sizes: APPAREL_SIZES,
    colors: [
      { id: 'forest', name: 'Forest Green', hex: '#1B3B2B', image: '/products/hoodie-forest-studio.jpg' },
      { id: 'black', name: 'Black', hex: '#1D1E20', image: '/products/hoodie-black-studio.jpg' },
      { id: 'grey', name: 'Vintage Heather Grey', hex: '#8E9296', image: '/products/hoodie-grey-studio.jpg' },
      { id: 'dust', name: 'Dust', hex: '#D9D2C5', image: '/products/hoodie-dust-studio.jpg' },
    ],
    badges: ['Embroidered', 'No-Drawcord Hood', '10 oz Fleece'],
    fabric: 'Combed ring-spun cotton heavyweight fleece (Bella+Canvas 4719)',
    gsm: '10 oz · 340 GSM',
    fit: 'Boxy drop-shoulder cut, structured double-layered crossover hood with no drawstrings',
    care: 'Wash cold, inside out. Hang dry. Do not iron over embroidery.',
    branding: 'Micro centered EXACT BITE chest embroidery + exactbite.com left-wrist stitch',
  },
  {
    id: 'tee',
    name: 'Boxy Heavyweight Tee',
    price: 38,
    defaultColor: 'forest',
    sizes: APPAREL_SIZES,
    colors: [
      {
        id: 'forest',
        name: 'Forest Green',
        hex: '#1B3B2B',
        image: '/products/tee-forest-back-studio.jpg',
        altImage: '/products/tee-forest-front-studio.jpg',
        primaryView: 'Back',
        altView: 'Front',
      },
      {
        id: 'black',
        name: 'Black',
        hex: '#1D1E20',
        image: '/products/tee-black-back-studio.jpg',
        altImage: '/products/tee-black-front-studio.jpg',
        primaryView: 'Back',
        altView: 'Front',
      },
      {
        id: 'cream',
        name: 'Natural',
        hex: '#EFECE4',
        image: '/products/tee-cream-back-studio.jpg',
        altImage: '/products/tee-cream-front-studio.jpg',
        primaryView: 'Back',
        altView: 'Front',
      },
    ],
    badges: ['Boxy Fit', 'Drop Shoulder', 'Front + Back Print'],
    fabric: '100% Airlume combed ring-spun heavyweight cotton (Bella+Canvas 3010)',
    gsm: '6.0 oz · Heavyweight Cotton',
    fit: 'Relaxed oversized boxy cut with dropped shoulders and thick ribbed collar',
    care: 'Wash cold, inside out. Hang dry.',
    branding: 'Minimalist EXACT BITE left-chest mark + Precision Nutrition editorial back lockup',
  },
  {
    id: 'pants',
    name: 'Open-Hem Wide-Leg Pants',
    price: 64,
    defaultColor: 'forest',
    sizes: APPAREL_SIZES,
    colors: [
      { id: 'forest', name: 'Forest Green', hex: '#1D3326', image: '/products/widepants-forest-studio.jpg' },
      { id: 'black', name: 'Washed Black', hex: '#191A1C', image: '/products/widepants-black-studio.jpg' },
      { id: 'grey', name: 'Carbon Grey', hex: '#5C605E', image: '/products/widepants-grey-studio.jpg' },
    ],
    badges: ['Open Hem', 'Wide Leg', '300 GSM Stretch'],
    fabric: '95% combed cotton, 5% elastane heavyweight stretch jersey',
    gsm: '8.8 oz · 300 GSM',
    fit: 'True wide straight-leg drape with clean open hem — zero tight ankle cuffs',
    care: 'Wash cold, inside out. Hang dry.',
    branding: 'Crisp cream EXACT BITE upper-left thigh wordmark',
  },
  {
    id: 'sweater',
    name: 'Heavyweight Embroidered Crewneck',
    price: 68,
    defaultColor: 'forest',
    sizes: APPAREL_SIZES,
    colors: [
      { id: 'forest', name: 'Forest Green', hex: '#1A3F32', image: '/products/sweater-forest-studio.jpg' },
      { id: 'cream', name: 'Bone', hex: '#EAE4D7', image: '/products/sweater-cream-studio.jpg' },
    ],
    badges: ['Embroidered', '8.5 oz Fleece'],
    fabric: 'Tightly knit 3-end fleece with 100% cotton face (Cotton Heritage M2480)',
    gsm: '8.5 oz · 288 GSM',
    fit: 'Structured relaxed crewneck with double-needle ribbed cuffs and hem',
    care: 'Wash cold, inside out. Tumble dry low or hang dry.',
    branding: 'Micro centered EXACT BITE chest embroidery + exactbite.com left-wrist stitch',
  },
  {
    id: 'beanie',
    name: 'Heavyweight Waffle Beanie',
    price: 26,
    defaultColor: 'forest',
    sizes: ['OS'],
    colors: [
      { id: 'forest', name: 'Cypress Green', hex: '#2C4337', image: '/products/beanie-forest-studio.jpg' },
      { id: 'black', name: 'Black', hex: '#1D1E20', image: '/products/beanie-black-studio.jpg' },
      { id: 'cream', name: 'Ecru', hex: '#EAE3D5', image: '/products/beanie-cream-studio.jpg' },
    ],
    badges: ['Embroidered', 'Ribbed Knit'],
    fabric: 'Heavyweight ribbed fisherman knit (AS Colour 1120)',
    gsm: 'Heavyweight ribbed acrylic knit',
    fit: 'Structured shallow-to-mid fisherman cuff, holds its shape cleanly',
    care: 'Hand wash cold. Reshape and dry flat.',
    branding: 'Direct front-cuff EXACT BITE satin-stitch embroidery',
  },
  {
    id: 'pombeanie',
    name: 'Heavyweight Pom-Pom Beanie',
    price: 28,
    defaultColor: 'black',
    sizes: ['OS'],
    colors: [
      { id: 'black', name: 'Black', hex: '#1D1E20', image: '/products/pombeanie-black-studio.jpg' },
      { id: 'grey', name: 'Heather Grey', hex: '#9BA0A6', image: '/products/pombeanie-grey-studio.jpg' },
    ],
    badges: ['Embroidered', 'Pom-Pom Cuff'],
    fabric: '12-inch knit cap with matching tonal pom-pom (Sportsman SP15)',
    gsm: 'Heavyweight 100% acrylic knit',
    fit: 'Classic folded cuff with plush tonal pom-pom crown',
    care: 'Hand wash cold. Reshape and dry flat.',
    branding: 'Direct front-cuff EXACT BITE satin-stitch embroidery',
  },
]

export const looks: Look[] = [
  {
    id: 'everyday-uniform',
    index: '01',
    name: 'Everyday Uniform',
    image: '/looks/04-everyday-uniform.jpg',
    pieces: [
      { productId: 'beanie', colorId: 'forest', pin: { x: 50, y: 9 } },
      { productId: 'hoodie', colorId: 'forest', pin: { x: 50, y: 32 } },
      { productId: 'pants', colorId: 'black', pin: { x: 50, y: 70 } },
    ],
  },
  {
    id: 'studio-morning',
    index: '02',
    name: 'Studio Morning',
    image: '/looks/01-studio-morning.jpg',
    pieces: [
      { productId: 'pombeanie', colorId: 'grey', pin: { x: 50, y: 9 } },
      { productId: 'hoodie', colorId: 'grey', pin: { x: 50, y: 32 } },
      { productId: 'pants', colorId: 'black', pin: { x: 50, y: 68 } },
    ],
  },
  {
    id: 'after-hours',
    index: '03',
    name: 'After Hours',
    image: '/looks/02-after-hours.jpg',
    pieces: [
      { productId: 'pombeanie', colorId: 'black', pin: { x: 50, y: 9 } },
      { productId: 'hoodie', colorId: 'black', pin: { x: 50, y: 32 } },
      { productId: 'pants', colorId: 'grey', pin: { x: 50, y: 70 } },
    ],
  },
  {
    id: 'off-duty',
    index: '04',
    name: 'Off Duty',
    image: '/looks/03-off-duty.jpg',
    pieces: [
      { productId: 'beanie', colorId: 'cream', pin: { x: 50, y: 9 } },
      { productId: 'sweater', colorId: 'forest', pin: { x: 50, y: 32 } },
      { productId: 'pants', colorId: 'forest', pin: { x: 50, y: 70 } },
    ],
  },
]

export const sizeGuides: Record<ProductId, SizeGuide> = {
  hoodie: {
    columns: ['Size', 'Chest', 'Length', 'Sleeve'],
    rows: [
      ['S', '23', '26.5', '23.5'],
      ['M', '24.5', '27.5', '24'],
      ['L', '26', '28.5', '24.5'],
      ['XL', '27.5', '29.5', '25'],
      ['XXL', '29', '30.5', '25.5'],
    ],
  },
  tee: {
    columns: ['Size', 'Chest', 'Length', 'Shoulder'],
    rows: [
      ['S', '21.5', '27.5', '20.5'],
      ['M', '23', '28.5', '21.5'],
      ['L', '24.5', '29.5', '22.5'],
      ['XL', '26', '30.5', '23.5'],
      ['XXL', '27.5', '31.5', '24.5'],
    ],
  },
  sweater: {
    columns: ['Size', 'Chest', 'Length', 'Sleeve'],
    rows: [
      ['S', '21', '26.5', '24'],
      ['M', '22.5', '27.5', '24.5'],
      ['L', '24', '28.5', '25'],
      ['XL', '25.5', '29.5', '25.5'],
      ['XXL', '27', '30.5', '26'],
    ],
  },
  pants: {
    columns: ['Size', 'Waist', 'Inseam', 'Outseam'],
    rows: [
      ['S', '14.5', '30', '40.5'],
      ['M', '15.5', '30.5', '41.5'],
      ['L', '16.5', '31', '42.5'],
      ['XL', '17.5', '31.5', '43.5'],
      ['XXL', '18.5', '32', '44.5'],
    ],
  },
  beanie: {
    columns: ['Size', 'Width', 'Height'],
    rows: [['OS', '8.5', '8']],
  },
  pombeanie: {
    columns: ['Size', 'Width', 'Height'],
    rows: [['OS', '8.5', '11']],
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
