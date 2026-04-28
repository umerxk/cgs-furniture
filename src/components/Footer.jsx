import { Link } from 'react-router-dom'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <h3>CGS Furniture</h3>
          <p>
            Heirloom-quality wood furniture, made by hand for rooms that
            outlast trends.
          </p>
          <a href="mailto:info@cgsfurniture.com" className="footer__email">
            info@cgsfurniture.com
          </a>
        </div>

        <div className="footer__col">
          <h4>Explore</h4>
          <Link to="/">Home</Link>
          <Link to="/collection">Collection</Link>
          <Link to="/craftsmanship">Craftsmanship</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer__col">
          <h4>Studio</h4>
          <span>Mon — Fri · 9:00 — 18:00</span>
          <span>Sat · By appointment</span>
          <span>Sun · Closed</span>
        </div>

        <div className="footer__col">
          <h4>Follow</h4>
          <a href="#" aria-label="Instagram">Instagram</a>
          <a href="#" aria-label="Pinterest">Pinterest</a>
          <a href="#" aria-label="Behance">Behance</a>
        </div>
      </div>

      <div className="footer__bottom container">
        <span>© {new Date().getFullYear()} CGS Furniture.</span>
        <span>Crafted with care · Built to last generations.</span>
      </div>
    </footer>
  )
}

export default Footer
