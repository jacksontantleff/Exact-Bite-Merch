'use client'

import { useEffect, useRef, useState } from 'react'

const LABELS = ['Front', 'Right', 'Back', 'Left']

const heroSet = (src: string) =>
  [800, 1200, 1600].map((w) => src.replace('-1200.webp', '-' + w + '.webp') + ' ' + w + 'w').join(', ')
const heroSizes = '(max-width: 900px) 100vw, 50vw'

export function HeroViewer({ frames, fallback, alt }: { frames: string[]; fallback: string; alt: string }) {
  const [enabled, setEnabled] = useState(false)
  const [frame, setFrame] = useState(0)
  const [loaded, setLoaded] = useState(false)
  const drag = useRef<{ x: number; start: number } | null>(null)
  const stageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const query = window.matchMedia('(min-width: 900px)')
    const update = () => setEnabled(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!enabled) return
    let cancelled = false
    let done = 0
    const start = () => {
      for (const src of frames) {
        const img = new Image()
        img.onload = img.onerror = () => {
          done += 1
          if (!cancelled && done === frames.length) setLoaded(true)
        }
        img.sizes = heroSizes
          img.srcset = heroSet(src)
            img.src = src
      }
    }
    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(start, { timeout: 1800 })
      : window.setTimeout(start, 400)
    return () => {
      cancelled = true
      if (window.cancelIdleCallback && typeof idle === "number") window.cancelIdleCallback(idle)
      else window.clearTimeout(idle as number)
    }
  }, [enabled, frames])

  const step = Math.max(40, (stageRef.current?.clientWidth ?? 480) / 8)

  return (
    <div
      ref={stageRef}
      className={'hero-visual hero-viewer' + (enabled ? ' is-interactive' : '')}
      role={enabled ? 'slider' : undefined}
      aria-label={enabled ? 'Rotate the hoodie' : undefined}
      aria-valuemin={enabled ? 1 : undefined}
      aria-valuemax={enabled ? frames.length : undefined}
      aria-valuenow={enabled ? frame + 1 : undefined}
      aria-valuetext={enabled ? LABELS[frame] : undefined}
      tabIndex={enabled ? 0 : undefined}
      onKeyDown={(event) => {
        if (!enabled) return
        if (event.key === 'ArrowRight') setFrame((f) => (f + 1) % frames.length)
        if (event.key === 'ArrowLeft') setFrame((f) => (f - 1 + frames.length) % frames.length)
      }}
      onPointerDown={(event) => {
        if (!enabled) return
        drag.current = { x: event.clientX, start: frame }
        event.currentTarget.setPointerCapture(event.pointerId)
      }}
      onPointerMove={(event) => {
        if (!enabled || !drag.current) return
        const delta = Math.round((event.clientX - drag.current.x) / step)
        const next = ((drag.current.start - delta) % frames.length + frames.length) % frames.length
        if (next !== frame) setFrame(next)
      }}
      onPointerUp={() => {
        drag.current = null
      }}
      onPointerCancel={() => {
        drag.current = null
      }}
    >
      {enabled && loaded
        ? frames.map((src, i) => (
            <img
              key={src}
              src={src}
              srcSet={heroSet(src)}
              sizes={heroSizes}
              alt={i === frame ? alt + ', ' + LABELS[i].toLowerCase() + ' view' : ''}
              aria-hidden={i !== frame}
              className={i === frame ? 'is-active' : ''}
              width={2000}
              height={2000}
              draggable={false}
              decoding="async"
            />
          ))
        : (
          <picture>
            <source media="(max-width: 900px)" srcSet="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==" />
            <img src={fallback} srcSet={heroSet(fallback)} sizes={heroSizes} fetchPriority="high" alt={alt} width={2000} height={2000} draggable={false} />
          </picture>
        )}
      {enabled && loaded && <span className="hero-viewer-hint">Drag to rotate</span>}
    </div>
  )
}
