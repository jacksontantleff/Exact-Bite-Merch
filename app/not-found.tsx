import { StoreShell } from '../src/components/StoreShell'

export default function NotFound() {
  return (
    <StoreShell>
      <section className="page-card not-found-card">
        <p className="eyebrow">404</p>
        <h1>This page could not be found.</h1>
        <p>The link may be old, or the page may have moved.</p>
        <p><a className="solid-btn not-found-home" href="/">Back to the shop</a></p>
      </section>
    </StoreShell>
  )
}
