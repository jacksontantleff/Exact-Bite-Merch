import { useBag } from '../store/bag'

const links = [
  { href: '/#capsule', label: 'Shop' },
  { href: '/#look', label: 'The Full Look' },
  { href: '/#specs', label: 'Specs' },
]

export function Header() {
  const { count, openBag } = useBag()

  return (
    <header className="site-header">
      <a className="wordmark" href="/" aria-label="Exact Bite home">
        <img src="/brand/wordmark-charcoal.svg" alt="Exact Bite" width="346" height="47" />
        <sup className="tm" aria-hidden="true">™</sup>
      </a>
      <nav className="site-nav" aria-label="Primary">
        {links.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
      <button className="bag-button" type="button" onClick={openBag} aria-label={`Shopping bag, ${count} items`}>
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <path
            d="M6.5 8.5h11l-.8 11.2a1.5 1.5 0 0 1-1.5 1.4H8.8a1.5 1.5 0 0 1-1.5-1.4L6.5 8.5Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path d="M9 8.5V7a3 3 0 0 1 6 0v1.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
        </svg>
        <span>{count}</span>
      </button>
      <nav className="mobile-nav" aria-label="Mobile">
        {links.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
