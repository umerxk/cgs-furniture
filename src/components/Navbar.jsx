import { useState, useEffect } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import logoImg from '../assets/images/1.png'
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
          <img src={logoImg} alt="CGS Furniture" className="nav__logo" />
        </Link>

        <nav className={`nav__links ${open ? 'nav__links--open' : ''}`}>
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/collection">Services</NavLink>
          <NavLink to="/craftsmanship">Manufacturing</NavLink>
          <NavLink to="/projects">Projects</NavLink>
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
