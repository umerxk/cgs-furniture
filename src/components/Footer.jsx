import { Link } from 'react-router-dom'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <h3>C G S Furniture LLC</h3>
          <p>
            Leading UAE-based manufacturer and supplier of premium steel and
            wooden furniture for commercial, hospitality, medical, and
            residential sectors.
          </p>
          <a href="mailto:info@cgsfurniture.com" className="footer__email">
            info@cgsfurniture.com
          </a>
        </div>

        <div className="footer__col">
          <h4>Explore</h4>
          <Link to="/">Home</Link>
          <Link to="/collection">Services</Link>
          <Link to="/craftsmanship">Manufacturing</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer__col">
          <h4>Address</h4>
          <span>Office No. 123, Building No. 101</span>
          <span>Malick Abdullah, Hor Al Anz</span>
          <span>Deira, Dubai, UAE</span>
          <a href="tel:+971509805513" style={{ marginTop: '0.5rem', display: 'block' }}>+971 50 980 5513</a>
        </div>

        <div className="footer__col">
          <h4>Services</h4>
          <span>Office Furniture</span>
          <span>Hotel & Hospitality</span>
          <span>Hospital Furniture</span>
          <span>Interior Fit-Out</span>
          <span>Joinery & Doors</span>
        </div>
      </div>

      <div className="footer__bottom container">
        <span>© C G S Furniture LLC. All rights reserved.</span>
        <span>Design. Build. Challenge.</span>
      </div>
    </footer>
  )
}

export default Footer
