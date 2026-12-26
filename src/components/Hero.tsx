import { getColor, getProduct } from '../data/catalog'

export function Hero() {
  const hoodie = getColor(getProduct('hoodie'), 'ivy')
  return (
    <section className="hero" id="hero">
      <div className="hero-copy">
        <p className="hero-eyebrow">Exact Bite · Est. Capsule</p>
        <h1>
          <span>Exact Bite</span>
          <span className="hero-sub-title">Capsule 01</span>
        </h1>
        <p className="hero-lede">Heavyweight essentials in forest green, cream, and charcoal. Four pieces, one uniform.</p>
        <a className="solid-btn hero-cta" href="#capsule">
          Shop Capsule 01
        </a>
      </div>
      <a className="hero-visual" href="#capsule" aria-label="Shop the Boxy Heavyweight Hoodie">
        <img src={hoodie.image} alt="Exact Bite Boxy Heavyweight Hoodie in Ivy Green" />
      </a>
    </section>
  )
}
