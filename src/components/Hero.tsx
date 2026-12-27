import { getColor, getProduct } from '../data/catalog'

export function Hero() {
  const hoodie = getColor(getProduct('hoodie'), 'forest')
  return (
    <section className="hero" id="hero">
      <div className="hero-copy">
        <p className="hero-eyebrow">Exact Bite · Capsule 01 · Embroidered</p>
        <h1>
          <span>Exact Bite</span>
          <span className="hero-sub-title">Capsule 01</span>
        </h1>
        <p className="hero-lede">
          Six heavyweight essentials — structured no-drawcord hoodies, boxy drop-shoulder tees, open-hem wide-leg pants, and embroidered knits.
        </p>
        <a className="solid-btn hero-cta" href="#capsule">
          Shop Capsule 01
        </a>
      </div>
      <a className="hero-visual" href="#capsule" aria-label="Shop the Boxy Heavyweight Hoodie">
        <img src={hoodie.image} alt="Exact Bite Boxy Heavyweight Hoodie in Forest Green with embroidered chest mark" />
      </a>
    </section>
  )
}
