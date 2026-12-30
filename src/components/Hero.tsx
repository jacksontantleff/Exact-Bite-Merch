import { HeroViewer } from './HeroViewer'

const FRAMES = ['front', 'right', 'back', 'left'].map((view) => '/products/hero/hoodie-forest-rot-' + view + '-1200.webp')
const PIXEL = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw=='
const LOOK = '/lookbook/01-forest-tonal/mobile/front-4x5-'

export function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-copy">
        <p className="hero-eyebrow">Exact Bite · Capsule 01</p>
        <h1>
          <span>Exact Bite</span>
          <span className="hero-sub-title">Capsule 01</span>
        </h1>
        <p className="hero-lede">
          Heavyweight essentials with small embroidered marks. Boxy and sculpted hoodies, crewnecks, wide-leg pants, and beanies.
        </p>
        <a className="solid-btn hero-cta" href="#capsule">
          Shop Capsule 01
        </a>
      </div>
      <figure className="hero-editorial">
        <picture>
          <source media="(min-width: 901px)" srcSet={PIXEL} />
          <source
            media="(max-width: 900px)"
            type="image/avif"
            srcSet={LOOK + '2x.avif 800w, ' + LOOK + '3x.avif 1080w'}
            sizes="100vw"
          />
          <source
            media="(max-width: 900px)"
            type="image/webp"
            srcSet={LOOK + '2x.webp 800w, ' + LOOK + '3x.webp 1080w'}
            sizes="100vw"
          />
          <img
            src={LOOK + '2x.webp'}
            alt="Model wearing the Forest Tonal look: forest green boxy hoodie, wide-leg pants, and cuffed beanie"
            width={800}
            height={1000}
            fetchPriority="high"
            decoding="async"
          />
        </picture>
      </figure>
      <HeroViewer frames={FRAMES} fallback={FRAMES[0]} alt="Exact Bite Boxy Heavyweight Hoodie in Forest Green" />
    </section>
  )
}
