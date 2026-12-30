export type ProductId = 'hoodie' | 'sculpted' | 'tee' | 'sweater' | 'pants' | 'beanie' | 'pombeanie'

export type Colorway = {
  id: string
  name: string
  hex: string
  image: string
  altImage?: string
  primaryView?: string
  altView?: string
  gallery?: GalleryImage[]
}

export type GalleryImage = {
  src: string
  label: string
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
    price: 73,
    defaultColor: 'forest',
    sizes: APPAREL_SIZES,
    colors: [
      { id: 'forest', name: 'Forest Green', hex: '#1B3B2B', image: '/products/gallery/hoodie-forest-front.jpg', gallery: [{ src: '/products/gallery/hoodie-forest-front.jpg', label: 'Front' }, { src: '/products/gallery/hoodie-forest-chest-detail.jpg', label: 'Chest embroidery detail' }, { src: '/products/gallery/hoodie-forest-side.jpg', label: 'Left side, wrist embroidery' }, { src: '/products/gallery/hoodie-forest-wrist-detail.jpg', label: 'Wrist embroidery detail' }, { src: '/products/gallery/hoodie-forest-back.jpg', label: 'Back' }] },
      { id: 'black', name: 'Black', hex: '#1D1E20', image: '/products/gallery/hoodie-black-front.jpg', gallery: [{ src: '/products/gallery/hoodie-black-front.jpg', label: 'Front' }, { src: '/products/gallery/hoodie-black-chest-detail.jpg', label: 'Chest embroidery detail' }, { src: '/products/gallery/hoodie-black-side.jpg', label: 'Left side, wrist embroidery' }, { src: '/products/gallery/hoodie-black-wrist-detail.jpg', label: 'Wrist embroidery detail' }, { src: '/products/gallery/hoodie-black-back.jpg', label: 'Back' }] },
      { id: 'grey', name: 'Vintage Heather Grey', hex: '#8E9296', image: '/products/gallery/hoodie-grey-front.jpg', gallery: [{ src: '/products/gallery/hoodie-grey-front.jpg', label: 'Front' }, { src: '/products/gallery/hoodie-grey-chest-detail.jpg', label: 'Chest embroidery detail' }, { src: '/products/gallery/hoodie-grey-side.jpg', label: 'Left side, wrist embroidery' }, { src: '/products/gallery/hoodie-grey-wrist-detail.jpg', label: 'Wrist embroidery detail' }, { src: '/products/gallery/hoodie-grey-back.jpg', label: 'Back' }] },
      { id: 'dust', name: 'Dust', hex: '#D9D2C5', image: '/products/gallery/hoodie-dust-front.jpg', gallery: [{ src: '/products/gallery/hoodie-dust-front.jpg', label: 'Front' }, { src: '/products/gallery/hoodie-dust-chest-detail.jpg', label: 'Chest embroidery detail' }, { src: '/products/gallery/hoodie-dust-side.jpg', label: 'Left side, wrist embroidery' }, { src: '/products/gallery/hoodie-dust-wrist-detail.jpg', label: 'Wrist embroidery detail' }, { src: '/products/gallery/hoodie-dust-back.jpg', label: 'Back' }] },
    ],
    badges: ['Embroidered', 'No-Drawcord Hood', '10 oz Fleece'],
    fabric: 'Combed ring-spun cotton heavyweight fleece (Bella+Canvas 4719)',
    gsm: '10 oz · 340 GSM',
    fit: 'Boxy drop-shoulder cut, structured double-layered crossover hood with no drawstrings',
    care: 'Wash cold, inside out. Hang dry. Do not iron over embroidery.',
    branding: 'Small centered EXACT BITE chest embroidery, exactbite.com on the left wrist',
  },
  {
    id: 'sculpted',
    name: 'Sculpted Heavyweight Hoodie',
    price: 90,
    defaultColor: 'black',
    sizes: APPAREL_SIZES,
    colors: [
      { id: 'black', name: 'Black', hex: '#212728', image: '/products/gallery/sculpted-black-front.jpg', gallery: [{ src: '/products/gallery/sculpted-black-front.jpg', label: 'Front' }, { src: '/products/gallery/sculpted-black-chest-detail.jpg', label: 'Chest embroidery detail' }, { src: '/products/gallery/sculpted-black-back.jpg', label: 'Back' }] },
      { id: 'stone', name: 'Stone', hex: '#C1B8A1', image: '/products/gallery/sculpted-stone-front.jpg', gallery: [{ src: '/products/gallery/sculpted-stone-front.jpg', label: 'Front' }, { src: '/products/gallery/sculpted-stone-chest-detail.jpg', label: 'Chest embroidery detail' }, { src: '/products/gallery/sculpted-stone-back.jpg', label: 'Back' }] },
    ],
    badges: ['Embroidered', '15 oz Organic Fleece'],
    fabric: '80% organic combed ring-spun cotton, 20% recycled polyester, brushed fleece with an organic cotton face (Stanley/Stella SASU057)',
    gsm: '15 oz · 500 GSM',
    fit: 'Structured heavyweight fit with a double-layer hood and cotton rib at the cuffs and hem',
    care: 'Wash cold, inside out. Hang dry. Do not iron over embroidery.',
    branding: 'Small centered EXACT BITE chest embroidery + exactbite.com left-wrist stitch',
  },
  {
    id: 'tee',
    name: 'Boxy Heavyweight Tee',
    price: 51,
    defaultColor: 'forest',
    sizes: APPAREL_SIZES,
    colors: [
      { id: 'forest', name: 'Forest Green', hex: '#1B3B2B', image: '/products/gallery/tee-forest-front.jpg', gallery: [{ src: '/products/gallery/tee-forest-front.jpg', label: 'Front' }, { src: '/products/gallery/tee-forest-chest-detail.jpg', label: 'Chest print detail' }, { src: '/products/gallery/tee-forest-back.jpg', label: 'Back, Precision Nutrition / Eat With Intent print' }, { src: '/products/gallery/tee-forest-back-detail.jpg', label: 'Precision Nutrition / Eat With Intent back print detail' }, { src: '/products/gallery/tee-forest-inside-detail.jpg', label: 'Inside back neck print' }] },
      { id: 'black', name: 'Black', hex: '#1D1E20', image: '/products/gallery/tee-black-front.jpg', gallery: [{ src: '/products/gallery/tee-black-front.jpg', label: 'Front' }, { src: '/products/gallery/tee-black-chest-detail.jpg', label: 'Chest print detail' }, { src: '/products/gallery/tee-black-back.jpg', label: 'Back, Precision Nutrition / Eat With Intent print' }, { src: '/products/gallery/tee-black-back-detail.jpg', label: 'Precision Nutrition / Eat With Intent back print detail' }, { src: '/products/gallery/tee-black-inside-detail.jpg', label: 'Inside back neck print' }] },
      { id: 'cream', name: 'Natural', hex: '#EFECE4', image: '/products/gallery/tee-cream-front.jpg', gallery: [{ src: '/products/gallery/tee-cream-front.jpg', label: 'Front' }, { src: '/products/gallery/tee-cream-chest-detail.jpg', label: 'Chest print detail' }, { src: '/products/gallery/tee-cream-back.jpg', label: 'Back, Precision Nutrition / Eat With Intent print' }, { src: '/products/gallery/tee-cream-back-detail.jpg', label: 'Precision Nutrition / Eat With Intent back print detail' }, { src: '/products/gallery/tee-cream-inside-detail.jpg', label: 'Inside back neck print' }] },
    ],
    badges: ['Boxy Fit', 'Drop Shoulder', 'Front + Back Print'],
    fabric: '100% Airlume combed ring-spun heavyweight cotton (Bella+Canvas 3010)',
    gsm: '6.0 oz · Heavyweight Cotton',
    fit: 'Relaxed boxy cut with dropped shoulders and a thick ribbed collar',
    care: 'Wash cold, inside out. Hang dry.',
    branding: 'Centered EXACT BITE™ chest print, the Precision Nutrition / Eat With Intent back print, and a small PHIL 4:13 print inside the back neck',
  },
  {
    id: 'pants',
    name: 'Open-Hem Wide-Leg Pants',
    price: 64,
    defaultColor: 'forest',
    sizes: APPAREL_SIZES,
    colors: [
      { id: 'forest', name: 'Forest Green', hex: '#1D3326', image: '/products/gallery/pants-forest-front.jpg', gallery: [{ src: '/products/gallery/pants-forest-front.jpg', label: 'Front' }, { src: '/products/gallery/pants-forest-thigh-detail.jpg', label: 'Thigh mark detail' }, { src: '/products/gallery/pants-forest-back.jpg', label: 'Back' }] },
      { id: 'black', name: 'Washed Black', hex: '#191A1C', image: '/products/gallery/pants-black-front.jpg', gallery: [{ src: '/products/gallery/pants-black-front.jpg', label: 'Front' }, { src: '/products/gallery/pants-black-thigh-detail.jpg', label: 'Thigh mark detail' }, { src: '/products/gallery/pants-black-back.jpg', label: 'Back' }] },
      { id: 'grey', name: 'Carbon Grey', hex: '#5C605E', image: '/products/gallery/pants-grey-front.jpg', gallery: [{ src: '/products/gallery/pants-grey-front.jpg', label: 'Front' }, { src: '/products/gallery/pants-grey-thigh-detail.jpg', label: 'Thigh mark detail' }, { src: '/products/gallery/pants-grey-back.jpg', label: 'Back' }] },
    ],
    badges: ['Open Hem', 'Wide Leg', '300 GSM Stretch'],
    fabric: '95% combed cotton, 5% elastane heavyweight stretch jersey',
    gsm: '8.8 oz · 300 GSM',
    fit: 'Wide, straight leg with a clean open hem',
    care: 'Wash cold, inside out. Hang dry.',
    branding: 'Small EXACT BITE wordmark on the upper left thigh',
  },
  {
    id: 'sweater',
    name: 'Heavyweight Embroidered Crewneck',
    price: 67,
    defaultColor: 'forest',
    sizes: APPAREL_SIZES,
    colors: [
      { id: 'forest', name: 'Forest Green', hex: '#1A3F32', image: '/products/gallery/sweater-forest-front.jpg', gallery: [{ src: '/products/gallery/sweater-forest-front.jpg', label: 'Front' }, { src: '/products/gallery/sweater-forest-chest-detail.jpg', label: 'Chest embroidery detail' }, { src: '/products/gallery/sweater-forest-side.jpg', label: 'Left side, wrist embroidery' }, { src: '/products/gallery/sweater-forest-wrist-detail.jpg', label: 'Wrist embroidery detail' }, { src: '/products/gallery/sweater-forest-back.jpg', label: 'Back, Precision Nutrition / Eat With Intent print' }, { src: '/products/gallery/sweater-forest-back-detail.jpg', label: 'Precision Nutrition / Eat With Intent back print detail' }, { src: '/products/gallery/sweater-forest-inside-detail.jpg', label: 'Inside back neck print' }] },
      { id: 'cream', name: 'Bone', hex: '#EAE4D7', image: '/products/gallery/sweater-cream-front.jpg', gallery: [{ src: '/products/gallery/sweater-cream-front.jpg', label: 'Front' }, { src: '/products/gallery/sweater-cream-chest-detail.jpg', label: 'Chest embroidery detail' }, { src: '/products/gallery/sweater-cream-side.jpg', label: 'Left side, wrist embroidery' }, { src: '/products/gallery/sweater-cream-wrist-detail.jpg', label: 'Wrist embroidery detail' }, { src: '/products/gallery/sweater-cream-back.jpg', label: 'Back, Precision Nutrition / Eat With Intent print' }, { src: '/products/gallery/sweater-cream-back-detail.jpg', label: 'Precision Nutrition / Eat With Intent back print detail' }, { src: '/products/gallery/sweater-cream-inside-detail.jpg', label: 'Inside back neck print' }] },
    ],
    badges: ['Embroidered', '8.5 oz Fleece'],
    fabric: 'Tightly knit 3-end fleece with 100% cotton face (Cotton Heritage M2480)',
    gsm: '8.5 oz · 288 GSM',
    fit: 'Structured relaxed crewneck with double-needle ribbed cuffs and hem',
    care: 'Wash cold, inside out. Tumble dry low or hang dry.',
    branding: 'Small centered EXACT BITE chest embroidery, exactbite.com on the left wrist, the Precision Nutrition / Eat With Intent back print, and a small PHIL 4:13 print inside the back neck',
  },
  {
    id: 'beanie',
    name: 'Cuffed Beanie',
    price: 28,
    defaultColor: 'spruce',
    sizes: ['OS'],
    colors: [
      { id: 'spruce', name: 'Spruce', hex: '#0F4A33', image: '/products/gallery/cuffed-spruce-front.jpg', gallery: [{ src: '/products/gallery/cuffed-spruce-front.jpg', label: 'Front' }, { src: '/products/gallery/cuffed-spruce-cuff-detail.jpg', label: 'Cuff embroidery detail' }] },
      { id: 'black', name: 'Black', hex: '#1D1E20', image: '/products/gallery/cuffed-black-front.jpg', gallery: [{ src: '/products/gallery/cuffed-black-front.jpg', label: 'Front' }, { src: '/products/gallery/cuffed-black-cuff-detail.jpg', label: 'Cuff embroidery detail' }] },
      { id: 'grey', name: 'Heather Grey', hex: '#A19F9B', image: '/products/gallery/cuffed-grey-front.jpg', gallery: [{ src: '/products/gallery/cuffed-grey-front.jpg', label: 'Front' }, { src: '/products/gallery/cuffed-grey-cuff-detail.jpg', label: 'Cuff embroidery detail' }] },
    ],
    badges: ['Embroidered', 'Cuffed Knit'],
    fabric: '100% turbo acrylic rib knit (Yupoong 1501KC)',
    gsm: '12 in knit, classic cuffed fit',
    fit: 'Classic cuffed beanie with a relaxed, easy fit',
    care: 'Hand wash cold. Reshape and dry flat.',
    branding: 'EXACT BITE satin-stitch embroidery on the front cuff',
  },
  {
    id: 'pombeanie',
    name: 'Heavyweight Pom-Pom Beanie',
    price: 28,
    defaultColor: 'black',
    sizes: ['OS'],
    colors: [
      { id: 'black', name: 'Black', hex: '#1D1E20', image: '/products/gallery/pombeanie-black-front.jpg', gallery: [{ src: '/products/gallery/pombeanie-black-front.jpg', label: 'Front' }, { src: '/products/gallery/pombeanie-black-cuff-detail.jpg', label: 'Cuff embroidery detail' }] },
      { id: 'grey', name: 'Heather Grey', hex: '#9BA0A6', image: '/products/gallery/pombeanie-grey-front.jpg', gallery: [{ src: '/products/gallery/pombeanie-grey-front.jpg', label: 'Front' }, { src: '/products/gallery/pombeanie-grey-cuff-detail.jpg', label: 'Cuff embroidery detail' }] },
    ],
    badges: ['Embroidered', 'Pom-Pom Cuff'],
    fabric: '12-inch knit cap with matching tonal pom-pom (Sportsman SP15)',
    gsm: 'Heavyweight 100% acrylic knit',
    fit: 'Classic folded cuff with plush tonal pom-pom crown',
    care: 'Hand wash cold. Reshape and dry flat.',
    branding: 'EXACT BITE satin-stitch embroidery on the front cuff',
  },
]

export const looks: Look[] = [
  {
    id: 'everyday-uniform',
    index: '01',
    name: 'Everyday Uniform',
    image: '/looks/04-everyday-uniform.jpg',
    pieces: [
      { productId: 'beanie', colorId: 'spruce', pin: { x: 50, y: 9 } },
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
      { productId: 'beanie', colorId: 'grey', pin: { x: 50, y: 9 } },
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
  sculpted: {
    columns: ['Size', 'Chest', 'Length', 'Sleeve'],
    rows: [
      ['S', '24', '25.25', '21.75'],
      ['M', '25.5', '26.5', '22.5'],
      ['L', '27.25', '27.5', '23.25'],
      ['XL', '29.25', '28.75', '23.5'],
      ['XXL', '31', '29.75', '23.5'],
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
