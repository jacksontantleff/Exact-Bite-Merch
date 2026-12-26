import { StoreShell } from '../../src/components/StoreShell'

export default function ContactPage() {
  return (
    <StoreShell>
      <section className="page-card">
        <p className="eyebrow">Help</p>
        <h1>Contact</h1>
        <p>
          Orders, sizing, and returns: <a href="mailto:support@exactbite.com">support@exactbite.com</a>
        </p>
      </section>
    </StoreShell>
  )
}
