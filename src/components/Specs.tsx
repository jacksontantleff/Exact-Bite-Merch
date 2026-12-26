import { products } from '../data/catalog'

export function Specs() {
  return (
    <section className="specs" id="specs">
      <div className="section-head">
        <p>Specs</p>
        <h2>Made to be worn, not collected.</h2>
      </div>
      <div className="spec-table">
        {products.map((product) => (
          <article key={product.id}>
            <h3>{product.name}</h3>
            <dl>
              <div>
                <dt>Cloth</dt>
                <dd>{product.fabric}</dd>
              </div>
              <div>
                <dt>Weight</dt>
                <dd>{product.gsm}</dd>
              </div>
              <div>
                <dt>Fit</dt>
                <dd>{product.fit}</dd>
              </div>
              <div>
                <dt>Mark</dt>
                <dd>{product.branding}</dd>
              </div>
              <div>
                <dt>Care</dt>
                <dd>{product.care}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </section>
  )
}
