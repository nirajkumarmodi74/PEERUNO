import { useEffect, useState } from 'react'
import { ArrowLeftRight, Menu, X } from 'lucide-react'

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Explore Skills', href: '/explore' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'About', href: '#why-peeruno' },
]

export default function PublicNavbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const closeOnResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false)
    }
    window.addEventListener('resize', closeOnResize)
    return () => window.removeEventListener('resize', closeOnResize)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="public-navbar" id="top">
      <div className="nav-inner">
        <a className="brand" href="/" aria-label="Peeruno home" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true">
            <ArrowLeftRight size={18} strokeWidth={2.2} />
          </span>
          <span>Peeruno</span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a key={item.label} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="desktop-actions">
          <a className="button button-ghost" href="/login">
            Login
          </a>
          <a className="button button-accent" href="/signup">
            Get Started
          </a>
        </div>

        <div className="mobile-actions">
          <a className="mobile-login" href="/login">
            Login
          </a>
          <button
            className="menu-button"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="mobile-nav" id="mobile-navigation" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <a key={item.label} href={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
          <a href="#faq" onClick={closeMenu}>
            FAQ
          </a>
          <div className="mobile-nav-actions">
            <a className="button button-secondary" href="/login" onClick={closeMenu}>
              Login
            </a>
            <a className="button button-accent" href="/signup" onClick={closeMenu}>
              Get Started
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
