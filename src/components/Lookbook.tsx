'use client'

import { useEffect, useRef, useState, useSyncExternalStore, type PointerEvent as ReactPointerEvent } from 'react'
import {
  BUNDLE_DISCOUNT,
  defaultSize,
  formatPrice,
  getColor,
  getProduct,
  looks as bundles,
  type LookPiece,
  type ProductId,
} from '../data/catalog'
import { useBag } from '../store/bag'
import { useCatalog } from '../store/catalog'
import './editorial-lookbook.css'

const piece = (productId: ProductId, colorId: string): LookPiece => ({ productId, colorId, pin: { x: 0, y: 0 } })

type EditorialLook = {
  id: string
  name: string
  colorway: string
  pieces: LookPiece[]
  bundleId?: string
}

const lookbook: EditorialLook[] = [
  {
    id: '01-forest-tonal',
    name: 'Forest Tonal',
    colorway: 'Forest Green / Spruce',
    pieces: [piece('hoodie', 'forest'), piece('pants', 'forest'), piece('beanie', 'spruce')],
  },
  {
    id: '02-black-pom',
    name: 'Black & Carbon',
    colorway: 'Black / Carbon Grey',
    pieces: [piece('hoodie', 'black'), piece('pants', 'grey'), piece('pombeanie', 'black')],
    bundleId: 'after-hours',
  },
  {
    id: '03-grey-heather',
    name: 'Heather Grey',
    colorway: 'Vintage Heather Grey / Carbon Grey',
    pieces: [piece('hoodie', 'grey'), piece('pants', 'grey'), piece('beanie', 'grey')],
  },
  {
    id: '04-sculpted-stone',
    name: 'Sculpted Stone',
    colorway: 'Stone / Carbon Grey',
    pieces: [piece('sculpted', 'stone'), piece('pants', 'grey')],
  },
  {
    id: '05-natural-tee',
    name: 'Natural Tee',
    colorway: 'Natural / Forest Green / Spruce',
    pieces: [piece('tee', 'cream'), piece('pants', 'forest'), piece('beanie', 'spruce')],
  },
]

const FRAMES = 36
const MOBILE = '(max-width: 900px)'
const REDUCED = '(prefers-reduced-motion: reduce)'
let introPlayed = false
const wrap = (n: number) => ((n % FRAMES) + FRAMES) % FRAMES
const num = (n: number) => String(n + 1).padStart(2, '0')
const base = (look: EditorialLook) => '/lookbook/' + look.id
const frameSrc = (look: EditorialLook, n: number) => base(look) + '/desktop/frames/frame-' + String(n).padStart(2, '0') + '.webp'

function subscribe(query: string, callback: () => void) {
  const media = window.matchMedia(query)
  media.addEventListener('change', callback)
  return () => media.removeEventListener('change', callback)
}

function useMedia(query: string) {
  return useSyncExternalStore(
    (callback) => subscribe(query, callback),
    () => (window.matchMedia(query).matches ? 'yes' : 'no'),
    () => 'unknown',
  )
}

function MediaSet(look: EditorialLook, ext: string, mobile: boolean, view: 'front' | 'back') {
  if (mobile) {
    const p = base(look) + '/mobile/' + view + '-4x5-'
    return p + '2x.' + ext + ' 800w, ' + p + '3x.' + ext + ' 1080w'
  }
  const p = base(look) + '/stills/' + view + '-'
  return p + '2x.' + ext + ' 864w, ' + p + '3x.' + ext + ' 1296w'
}

function Still({ look, view = 'front', mobile = false }: { look: EditorialLook; view?: 'front' | 'back'; mobile?: boolean }) {
  const top = getProduct(look.pieces[0].productId)
  const src = base(look) + (mobile ? '/mobile/' + view + '-4x5-2x.webp' : '/stills/' + view + '-2x.webp')
  return (
    <picture>
      <source type="image/avif" srcSet={MediaSet(look, 'avif', mobile, view)} sizes={mobile ? '(max-width: 640px) 84vw, 68vw' : '(max-width: 1200px) 50vw, 720px'} />
      <source type="image/webp" srcSet={MediaSet(look, 'webp', mobile, view)} sizes={mobile ? '(max-width: 640px) 84vw, 68vw' : '(max-width: 1200px) 50vw, 720px'} />
      <img
        src={src}
        width={mobile ? 800 : 864}
        height={mobile ? 1000 : 1152}
        loading="lazy"
        decoding="async"
        draggable={false}
        alt={look.name + ': ' + top.name + ', ' + view + ' view' + (top.id === 'tee' && view === 'back' ? ', Precision Nutrition / Eat With Intent back print' : '')}
      />
    </picture>
  )
}

function Turntable({ look, reduced }: { look: EditorialLook; reduced: boolean }) {
  const stage = useRef<HTMLDivElement>(null)
  const images = useRef<(HTMLImageElement | null)[]>([])
  const drag = useRef<{ x: number; frame: number; id: number } | null>(null)
  const [near, setNear] = useState(false)
  const [visible, setVisible] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [frame, setFrame] = useState<number | null>(null)
  const [playing, setPlaying] = useState(false)
  const [wantsFrames, setWantsFrames] = useState(false)
  const current = useRef(0)

  useEffect(() => {
    const el = stage.current
    if (!el) return
    const pre = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setNear(true)
        pre.disconnect()
      }
    }, { rootMargin: '200px 0px' })
    const vis = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.45 })
    pre.observe(el)
    vis.observe(el)
    return () => {
      pre.disconnect()
      vis.disconnect()
    }
  }, [])

  const beginLoad = near && (!reduced || wantsFrames)
  useEffect(() => {
    if (!beginLoad) return
    let cancelled = false
    let next = 0
    let count = 0
    let failed = false
    const poster = stage.current?.querySelector('img')
    const loadNext = () => {
      if (cancelled || next >= FRAMES) return
      const i = next++
      const img = new Image()
      img.decoding = 'async'
      img.fetchPriority = 'low'
      const done = (ok: boolean) => {
        if (cancelled) return
        if (ok) images.current[i] = img
        else failed = true
        count++
        if (count === FRAMES) setLoaded(!failed)
        loadNext()
      }
      img.onload = () => {
        img.decode().then(() => done(true), () => done(true))
      }
      img.onerror = () => done(false)
      img.src = frameSrc(look, i)
    }
    const start = () => {
      if (cancelled) return
      for (let i = 0; i < 6; i++) loadNext()
    }
    let started = false
    const once = () => {
      if (!started) {
        started = true
        start()
      }
    }
    if (!poster || poster.complete) once()
    else {
      poster.addEventListener('load', once, { once: true })
      poster.addEventListener('error', once, { once: true })
    }
    return () => {
      cancelled = true
      poster?.removeEventListener('load', once)
      poster?.removeEventListener('error', once)
    }
  }, [beginLoad, look])

  useEffect(() => {
    if (reduced) {
      setPlaying(false)
      return
    }
    if (loaded && visible && !introPlayed) {
      introPlayed = true
      setPlaying(true)
    }
  }, [loaded, visible, reduced])

  const videoRef = useRef<HTMLVideoElement>(null)
  const [videoVisible, setVideoVisible] = useState(false)
  useEffect(() => {
    if (!playing) {
      setVideoVisible(false)
      return
    }
    const video = videoRef.current
    if (!video) return
    let raf = 0
    video.muted = true
    video.playbackRate = 0.8
    void video.play().catch(() => setPlaying(false))
    const track = () => {
      if (video.duration > 0) {
        current.current = wrap(Math.round((video.currentTime / video.duration) * FRAMES))
      }
      raf = requestAnimationFrame(track)
    }
    raf = requestAnimationFrame(track)
    return () => {
      cancelAnimationFrame(raf)
      video.pause()
    }
  }, [playing])

  useEffect(() => {
    if (!visible && playing) setPlaying(false)
  }, [visible, playing])

  const stopIntro = () => {
    if (playing) {
      setPlaying(false)
      setFrame(current.current)
    }
  }

  const show = (n: number) => {
    introPlayed = true
    setPlaying(false)
    setWantsFrames(true)
    const f = wrap(n)
    current.current = f
    if (loaded || images.current[f]) setFrame(f)
    else setFrame(f === 0 ? null : f)
  }

  const onDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    introPlayed = true
    stopIntro()
    setWantsFrames(true)
    drag.current = { x: event.clientX, frame: current.current, id: event.pointerId }
    event.currentTarget.setPointerCapture(event.pointerId)
  }
  const onMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d || d.id !== event.pointerId) return
    const width = event.currentTarget.getBoundingClientRect().width || 600
    const delta = Math.round(((d.x - event.clientX) / width) * FRAMES)
    if (delta !== 0 || loaded) {
      const f = wrap(d.frame + delta)
      current.current = f
      setFrame(f)
    }
  }
  const onUp = () => {
    drag.current = null
  }

  const frameReady = frame !== null && loaded
  return (
    <figure className="elb-figure">
      <div
        ref={stage}
        className={'elb-stage' + (loaded ? ' is-ready' : '')}
        role="group"
        aria-roledescription="rotatable view"
        aria-label={look.name + '. Drag or use the left and right arrow keys to rotate.'}
        tabIndex={0}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onLostPointerCapture={onUp}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault()
            show(current.current + (event.key === 'ArrowRight' ? 1 : -1))
          }
        }}
      >
        <Still look={look} />
        {!loaded && frame === 18 && (
          <div className="elb-overlay"><Still look={look} view="back" /></div>
        )}
        {frameReady && frame !== 0 && (
          <div className="elb-overlay">
            <img src={frameSrc(look, frame!)} width={720} height={960} alt="" draggable={false} />
          </div>
        )}
        {playing && (
          <div className="elb-overlay elb-intro-video">
            <video
              ref={videoRef}
              className={videoVisible ? 'is-playing' : ''}
              width={720}
              height={960}
              muted
              playsInline
              preload="auto"
              aria-hidden="true"
              tabIndex={-1}
              onPlaying={() => setVideoVisible(true)}
              onEnded={() => {
                current.current = 0
                setFrame(0)
                setPlaying(false)
              }}
              onError={() => setPlaying(false)}
            >
              <source src={base(look) + '/desktop/turntable-720.webm'} type="video/webm" />
              <source src={base(look) + '/desktop/turntable-720.mp4'} type="video/mp4" />
            </video>
          </div>
        )}
        {playing && (
          <button type="button" className="elb-pause" onPointerDown={(e) => e.stopPropagation()} onClick={stopIntro}>Pause</button>
        )}
      </div>
      <figcaption className="elb-figure-caption">
        <span>Look {num(lookbook.indexOf(look))}</span>
        <span className="elb-caption-hint" aria-hidden="true">← Drag to rotate →</span>
        <span className="elb-view-controls">
          <button type="button" onClick={() => show(0)} aria-pressed={frame === null || frame === 0}>Front</button>
          <button type="button" onClick={() => show(18)} aria-pressed={frame === 18}>Back</button>
        </span>
      </figcaption>
    </figure>
  )
}

function MobileCarousel({
  onActive,
  reduced,
  scroller,
 } : {
  active?: number
  onActive: (index: number) => void
  reduced: boolean
  scroller: React.RefObject<HTMLDivElement | null>
}) {
  const [playingLook, setPlayingLook] = useState<number | null>(null)
  const [paused, setPaused] = useState(false)
  const [videoReady, setVideoReady] = useState<number | null>(null)

  useEffect(() => {
    const root = scroller.current
    if (!root) return
    const slides = Array.from(root.querySelectorAll<HTMLElement>('[data-slide]'))
    const ratios = new Map<HTMLElement, number>()
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) ratios.set(entry.target as HTMLElement, entry.isIntersecting ? entry.intersectionRatio : 0)
      let best: HTMLElement | null = null
      let bestRatio = 0
      for (const [slide, ratio] of ratios) {
        if (ratio > bestRatio) {
          best = slide
          bestRatio = ratio
        }
      }
      if (best && bestRatio > 0.15) {
        const index = Number(best.dataset.look)
        onActive(index)
        const front = best.dataset.view === 'front'
        setPlayingLook(front && bestRatio >= 0.55 && !document.hidden ? index : null)
      } else {
        setPlayingLook(null)
      }
    }, { threshold: [0, 0.15, 0.3, 0.45, 0.55, 0.7, 0.85, 1] })
    slides.forEach((slide) => observer.observe(slide))
    const visibility = () => {
      if (document.hidden) setPlayingLook(null)
      else {
        slides.forEach((slide) => {
          observer.unobserve(slide)
          observer.observe(slide)
        })
      }
    }
    document.addEventListener('visibilitychange', visibility)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', visibility)
    }
  }, [scroller, onActive])

  const videoLook = !reduced && !paused ? playingLook : null

  return (
    <div className="elb-mobile">
      <div className="elb-carousel" ref={scroller} aria-label="Lookbook images, front and back views" tabIndex={0} role="region">
        {lookbook.flatMap((look, index) =>
          (['front', 'back'] as const).map((view) => (
            <figure
              className="elb-slide"
              key={look.id + view}
              data-slide
              data-look={index}
              data-view={view}
              id={'lookbook-' + index + '-' + view}
            >
              <div className="elb-slide-media">
                <Still look={look} view={view} mobile />
                {view === 'front' && videoLook === index && (
                  <video
                    key={look.id}
                    className={'elb-video' + (videoReady === index ? ' is-playing' : '')}
                    width={640}
                    height={800}
                    muted
                    loop
                    autoPlay
                    playsInline
                    preload="none"
                    aria-hidden="true"
                    tabIndex={-1}
                    onPlaying={() => setVideoReady(index)}
                    ref={(video) => {
                      if (video) {
                        video.muted = true
                        void video.play().catch(() => undefined)
                      }
                    }}
                  >
                    <source src={base(look) + '/mobile/loop-4x5.webm'} type="video/webm" />
                    <source src={base(look) + '/mobile/loop-4x5.mp4'} type="video/mp4" />
                  </video>
                )}
                {view === 'front' && !reduced && playingLook === index && (
                  <button
                    type="button"
                    className="elb-pause"
                    onClick={() => {
                      setPaused((p) => !p)
                      setVideoReady(null)
                    }}
                    aria-label={paused ? 'Play lookbook video' : 'Pause lookbook video'}
                  >
                    {paused ? 'Play' : 'Pause'}
                  </button>
                )}
              </div>
              <figcaption className="elb-figure-caption">
                <span>Look {num(index)} — {look.name}</span>
                <span>{view === 'front' ? 'Front' : 'Back'}</span>
              </figcaption>
            </figure>
          )),
        )}
      </div>
    </div>
  )
}

function Shopping({ look, onOpen }: { look: EditorialLook; onOpen: (id: ProductId, colorId: string) => void }) {
  const catalog = useCatalog()
  const { addItem, addLook } = useBag()
  const [sizes, setSizes] = useState<Record<string, string>>(() =>
    Object.fromEntries(look.pieces.map((p) => [p.productId, defaultSize(getProduct(p.productId))])),
  )
  const bundle = look.bundleId ? bundles.find((b) => b.id === look.bundleId) : undefined
  const price = (p: LookPiece) => {
    const variant = catalog.variantFor(p.productId, p.colorId, sizes[p.productId])
    return variant ? variant.priceCents / 100 : catalog.priceFor(p.productId)
  }
  const subtotal = look.pieces.reduce((sum, p) => sum + price(p), 0)
  const total = bundle ? Math.round(subtotal * (1 - BUNDLE_DISCOUNT) * 100) / 100 : subtotal
  const unavailable = look.pieces.some((p) => catalog.soldOut(p.productId, p.colorId, sizes[p.productId]))
  const index = lookbook.indexOf(look)

  return (
    <div className="elb-shopping">
      <p className="elb-kicker">Look {num(index)} / {num(lookbook.length - 1)}</p>
      <h3>{look.name}</h3>
      <p className="elb-colorway">{look.colorway}</p>
      <ul className="elb-products">
        {look.pieces.map((p) => {
          const product = getProduct(p.productId)
          const color = getColor(product, p.colorId)
          const card = '/products/card/' + color.image.split('/').pop()
          return (
            <li key={p.productId}>
              <button type="button" className="elb-product" onClick={() => onOpen(p.productId, p.colorId)}>
                <img src={card} alt="" width={72} height={72} loading="lazy" decoding="async" />
                <span className="elb-product-name">
                  <strong>{product.name}</strong>
                  <span>{color.name}</span>
                </span>
                <span className="elb-product-price">{formatPrice(price(p))}</span>
              </button>
              <div className="elb-size">
                {product.sizes.length === 1 ? (
                  <span>One size</span>
                ) : (
                  <label>
                    <span className="elb-sr">Size for {product.name}</span>
                    <select
                      value={sizes[p.productId]}
                      onChange={(event) => setSizes((s) => ({ ...s, [p.productId]: event.target.value }))}
                    >
                      {product.sizes.map((size) => (
                        <option key={size} value={size} disabled={catalog.soldOut(p.productId, p.colorId, size)}>
                          {size}{catalog.soldOut(p.productId, p.colorId, size) ? ' — sold out' : ''}
                        </option>
                      ))}
                    </select>
                  </label>
                )}
              </div>
            </li>
          )
        })}
      </ul>
      <button
        type="button"
        className="elb-add"
        disabled={unavailable}
        onClick={() => {
          if (bundle) addLook(bundle, sizes)
          else for (const p of look.pieces) addItem(p.productId, p.colorId, sizes[p.productId])
        }}
      >
        <span>{unavailable ? 'Choose available sizes' : 'Shop the look'}</span>
        <span>{formatPrice(total)}</span>
      </button>
      <p className="elb-note">
        {bundle
          ? 'Adds all three pieces. The Full Look discount of 10% is applied.'
          : (look.pieces.length === 2 ? 'Adds both pieces shown in the sizes selected.' : 'Adds all three pieces shown in the sizes selected.')}
      </p>
    </div>
  )
}

export function Lookbook({ onOpen }: { onOpen: (id: ProductId, colorId: string) => void }) {
  const [active, setActive] = useState(0)
  const mobileState = useMedia(MOBILE)
  const reducedState = useMedia(REDUCED)
  const reduced = reducedState !== 'no'
  const scroller = useRef<HTMLDivElement>(null)
  const look = lookbook[active]

  useEffect(() => {
    if (mobileState !== 'yes') return
    const button = document.querySelector<HTMLElement>('.elb-selectors button.is-active')
    const nav = button?.parentElement
    if (!button || !nav) return
    const b = button.getBoundingClientRect()
    const n = nav.getBoundingClientRect()
    if (b.left < n.left + 16) nav.scrollLeft -= n.left + 16 - b.left
    else if (b.right > n.right - 16) nav.scrollLeft += b.right - (n.right - 16)
  }, [active, mobileState])

  const select = (index: number) => {
    setActive(index)
    if (mobileState === 'yes') {
      const root = scroller.current
      const slide = root?.querySelector<HTMLElement>('[data-look="' + index + '"][data-view="front"]')
      if (root && slide) {
        const padding = parseFloat(getComputedStyle(root).paddingLeft) || 0
        root.scrollTo({ left: slide.offsetLeft - padding, behavior: reduced ? 'auto' : 'smooth' })
      }
    }
  }

  return (
    <section className="elb" id="lookbook" aria-labelledby="lookbook-title">
      <div className="elb-inner">
        <div className="elb-head">
          <div>
            <p className="elb-kicker">Capsule 01</p>
            <h2 id="lookbook-title">Lookbook</h2>
          </div>
          <p className="elb-intro">Five ways to wear it.</p>
        </div>

        <div className="elb-grid">
          <nav className="elb-selectors" aria-label="Choose a look">
            {lookbook.map((item, index) => (
              <button
                type="button"
                key={item.id}
                className={index === active ? 'is-active' : ''}
                aria-pressed={index === active}
                onClick={() => select(index)}
              >
                <span className="elb-select-num">{num(index)}</span>
                <span>
                  <strong>{item.name}</strong>
                  <small>{item.colorway}</small>
                </span>
              </button>
            ))}
          </nav>

          <div className="elb-visual">
            {mobileState === 'no' ? (
              <Turntable key={look.id} look={look} reduced={reduced} />
            ) : mobileState === 'yes' ? (
              <MobileCarousel onActive={setActive} reduced={reduced} scroller={scroller} />
            ) : (
              <div className="elb-placeholder" />
            )}
          </div>

          <Shopping key={look.id} look={look} onOpen={onOpen} />
        </div>
      </div>
    </section>
  )
}
