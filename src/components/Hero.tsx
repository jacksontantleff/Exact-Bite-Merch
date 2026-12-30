import { HeroViewer } from './HeroViewer'

const FRAMES = ['front', 'right', 'back', 'left'].map((view) => '/products/hero/hoodie-forest-rot-' + view + '-1200.webp')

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
      <HeroViewer frames={FRAMES} fallback={FRAMES[0]} alt="Exact Bite Boxy Heavyweight Hoodie in Forest Green" />
    </section>
  )
}
