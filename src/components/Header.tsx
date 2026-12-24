import { useEffect, useState } from 'react'
import { brand } from '../data/brand'

const links = [
  ['shop', '#shop'],
  ['custom orders', '#custom'],
  ['say hello', '#contact'],
]

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 24)
    updateScroll()
    window.addEventListener('scroll', updateScroll, { passive: true })
    return () => window.removeEventListener('scroll', updateScroll)
  }, [])

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`} onKeyDown={(event) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false)
        event.currentTarget.querySelector<HTMLButtonElement>('.menu-button')?.focus()
      }
    }}>
      <a className="brand" href="#top" aria-label={`${brand.name}, home`}><span className="brand-mark" aria-hidden="true">☾</span> {brand.name}</a>
      <nav className="desktop-nav" aria-label="main navigation">
        {links.map(([label, href]) => <a href={href} key={label}>{label}</a>)}
      </nav>
      <div className="header-actions">
        <a className="order-link" href={brand.orderUrl} aria-label="order by instagram dm">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1"/><path d="m3 7 9 6 9-6"/></svg>
        </a>
        <button className="menu-button" aria-expanded={menuOpen} aria-controls="mobile-nav" aria-label={menuOpen ? 'close menu' : 'open menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? '×' : '☰'}</button>
      </div>
      <nav className={`mobile-nav${menuOpen ? ' is-open' : ''}`} id="mobile-nav" aria-label="mobile navigation" inert={!menuOpen} aria-hidden={!menuOpen}><div>{links.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}</div></nav>
    </header>
  )
}
