import { StoreShell } from '../../src/components/StoreShell'

export default function FaqPage() {
  return (
    <StoreShell>
      <section className="page-card">
        <p className="eyebrow">Help</p>
        <h1>FAQ</h1>
        <h2>How do I order?</h2>
        <p>Pick a size and add the piece to your bag. Checkout opens once payment processing is active, with card, Apple Pay, or Link.</p>
        <h2>When does it ship?</h2>
        <p>Each piece is made to order. US and Canada delivery is typically 3–5 business days after production.</p>
        <h2>Can I return it?</h2>
        <p>Yes. Unworn pieces can be returned within 30 days. See Shipping & Returns.</p>
        <h2>Where is my order?</h2>
        <p>Use Order lookup with your order number and email. Tracking appears when the shipment leaves.</p>
      </section>
    </StoreShell>
  )
}
