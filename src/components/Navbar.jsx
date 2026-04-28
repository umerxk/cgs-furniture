import { useState, useEffect } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="nav__inner container">
        <Link to="/" className="nav__brand" aria-label="CGS Furniture home">
          <span className="nav__mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" width="28" height="28">
              <path d="M6 24 L6 12 Q6 8 10 8 L22 8 Q26 8 26 12 L26 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/>
              <path d="M4 24 L28 24" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/>
              <path d="M9 24 L9 28 M23 24 L23 28" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/>
            </svg>
          </span>
          <span className="nav__brand-text">
            <strong>CGS</strong>
            <em>Furniture</em>
          </span>
        </Link>

        <nav className={`nav__links ${open ? 'nav__links--open' : ''}`}>
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/collection">Collection</NavLink>
          <NavLink to="/craftsmanship">Craftsmanship</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <Link to="/contact" className="btn nav__cta">Request a Quote</Link>
        </nav>

        <button
          className={`nav__burger ${open ? 'nav__burger--open' : ''}`}
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span /><span /><span />
        </button>
      </div>
    </header>
  )
}

export default Navbar
