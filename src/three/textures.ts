import * as THREE from 'three'

export function makeFabricTexture(kind: 'fleece' | 'knit' | 'waffle') {
  const size = 256
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas unsupported')

  ctx.fillStyle = '#808080'
  ctx.fillRect(0, 0, size, size)

  if (kind === 'fleece') {
    for (let i = 0; i < 9000; i += 1) {
      const shade = 110 + Math.floor(Math.random() * 50)
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`
      ctx.fillRect(Math.random() * size, Math.random() * size, 1.4, 1.4)
    }
  }

  if (kind === 'knit') {
    for (let y = 0; y < size; y += 6) {
      for (let x = 0; x < size; x += 6) {
        const offset = (y / 6) % 2 === 0 ? 0 : 3
        ctx.fillStyle = '#6f6f6f'
        ctx.beginPath()
        ctx.ellipse(x + offset, y, 2.2, 3.1, 0, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = '#9a9a9a'
        ctx.beginPath()
        ctx.ellipse(x + offset, y - 1, 1.2, 1.6, 0, 0, Math.PI * 2)
        ctx.fill()
      }
    }
  }

  if (kind === 'waffle') {
    ctx.strokeStyle = '#6a6a6a'
    ctx.lineWidth = 2
    for (let i = 0; i <= size; i += 10) {
      ctx.beginPath()
      ctx.moveTo(i, 0)
      ctx.lineTo(i, size)
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(0, i)
      ctx.lineTo(size, i)
      ctx.stroke()
    }
    ctx.strokeStyle = '#9c9c9c'
    ctx.lineWidth = 1
    for (let i = 5; i <= size; i += 10) {
      ctx.beginPath()
      ctx.moveTo(i, 0)
      ctx.lineTo(i, size)
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(0, i)
      ctx.lineTo(size, i)
      ctx.stroke()
    }
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.wrapS = THREE.RepeatWrapping
  texture.wrapT = THREE.RepeatWrapping
  texture.repeat.set(kind === 'waffle' ? 4 : 6, kind === 'waffle' ? 4 : 6)
  texture.anisotropy = 8
  return texture
}

export function makeWordmarkTexture(fill: string) {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 180
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas unsupported')
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  ctx.fillStyle = fill
  ctx.font = '500 78px "Times New Roman", Georgia, serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.letterSpacing = '10px'
  ctx.fillText('EXACT BITE', 470, 96)
  ctx.fillStyle = '#10B981'
  ctx.beginPath()
  ctx.arc(860, 92, 11, 0, Math.PI * 2)
  ctx.fill()

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 8
  return texture
}

export function markColor(hex: string) {
  const value = hex.replace('#', '')
  const r = Number.parseInt(value.slice(0, 2), 16)
  const g = Number.parseInt(value.slice(2, 4), 16)
  const b = Number.parseInt(value.slice(4, 6), 16)
  const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
  return luminance > 0.62 ? '#1C1C1E' : '#F3EFE6'
}
