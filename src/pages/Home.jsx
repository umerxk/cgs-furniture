import { Link } from 'react-router-dom'
import './Home.css'

const featured = [
  {
    name: 'Aldwin Lounge Chair',
    wood: 'American Walnut',
    price: 'From AED 5,400',
    tone: 'walnut',
  },
  {
    name: 'Hearth Dining Table',
    wood: 'Reclaimed White Oak',
    price: 'From AED 11,900',
    tone: 'oak',
  },
  {
    name: 'Brookside Sideboard',
    wood: 'Solid Cherry',
    price: 'From AED 10,600',
    tone: 'cherry',
  },
]

function Home() {
  return (
    <main className="home">
      <section className="hero">
        <div className="hero__bg" aria-hidden="true">
          <div className="hero__grain" />
        </div>

        <div className="container hero__inner">
          <div className="hero__copy">
            <p className="eyebrow">Est. 2007 · Handmade in Dubai</p>
            <h1>
              Wood that <em>remembers</em> the hands that shaped it.
            </h1>
            <p className="hero__lede">
              CGS Furniture is a small workshop crafting heirloom-quality
              tables, chairs, and storage from solid hardwood. Every joint is
              cut by hand. Every grain is chosen on purpose.
            </p>
            <div className="hero__actions">
              <Link to="/collection" className="btn">
                Explore the Collection →
              </Link>
              <Link to="/craftsmanship" className="btn btn--ghost">
                Our Craftsmanship
              </Link>
            </div>

            <ul className="hero__stats">
              <li>
                <strong>18+</strong>
                <span>Years of craft</span>
              </li>
              <li>
                <strong>120+</strong>
                <span>Pieces a year</span>
              </li>
              <li>
                <strong>100%</strong>
                <span>Solid hardwood</span>
              </li>
            </ul>
          </div>

          <div className="hero__art" aria-hidden="true">
            <div className="hero__ring" />
            <div className="chair-scene">
              <div className="chair">
                <div className="chair__back" />
                <div className="chair__seat" />
                <div className="chair__leg chair__leg--left" />
                <div className="chair__leg chair__leg--right" />
                <div className="chair__support chair__support--left" />
                <div className="chair__support chair__support--right" />
              </div>
              <div className="chair-shadow" />
            </div>
            <span className="hero__tag hero__tag--top">Hand-cut joinery</span>
            <span className="hero__tag hero__tag--bottom">Solid walnut · No veneer</span>
          </div>
        </div>
      </section>

      <section className="section featured">
        <div className="container">
          <div className="section__head">
            <span className="eyebrow">Featured pieces</span>
            <h2>A small, considered collection.</h2>
            <p>
              We don't release new pieces every season. Each design is
              prototyped, lived with, and refined for years before it earns a
              spot in the catalog.
            </p>
          </div>

          <div className="featured__grid">
            {featured.map((item) => (
              <article className={`piece piece--${item.tone}`} key={item.name}>
                <div className="piece__art" aria-hidden="true">
                  {item.tone === 'walnut' && <ChairArt />}
                  {item.tone === 'oak' && <TableArt />}
                  {item.tone === 'cherry' && <SideboardArt />}
                </div>
                <div className="piece__meta">
                  <h3>{item.name}</h3>
                  <p className="piece__wood">{item.wood}</p>
                  <p className="piece__price">{item.price}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="featured__cta">
            <Link to="/collection" className="btn btn--ghost">
              View full collection
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--cream story">
        <div className="container story__inner">
          <div className="story__copy">
            <span className="eyebrow">Our philosophy</span>
            <h2>Built once. Loved for generations.</h2>
            <p>
              We believe great furniture should feel like family. It should
              gather scratches that turn into stories, polish where elbows have
              rested, and a quiet warmth that only solid wood can offer.
            </p>
            <p>
              Every CGS piece begins as a sketch on butcher paper and ends in a
              home where it's meant to stay. No flat-pack. No particleboard.
              No shortcuts.
            </p>
            <Link to="/craftsmanship" className="btn">
              How we work →
            </Link>
          </div>

          <figure className="story__quote">
            <blockquote>
              "The wood tells you how to cut it. We just listen carefully."
            </blockquote>
            <figcaption>— Khalid Al Saadi, Founder & Master Joiner</figcaption>
          </figure>
        </div>
      </section>

      <section className="section materials">
        <div className="container">
          <div className="section__head">
            <span className="eyebrow">Sourced honestly</span>
            <h2>Wood we work with.</h2>
            <p>
              We import from FSC-certified mills across North America and
              Europe — every board tracked from forest to our Al Quoz workshop.
            </p>
          </div>

          <div className="materials__grid">
            <article className="wood-card wood-card--walnut">
              <div className="wood-card__swatch" />
              <h3>American Walnut</h3>
              <p>Deep chocolate tones with violet undertones. Ages to a soft caramel over decades.</p>
            </article>
            <article className="wood-card wood-card--oak">
              <div className="wood-card__swatch" />
              <h3>White Oak</h3>
              <p>Pale and structural with prominent grain. Holds joinery and finish like nothing else.</p>
            </article>
            <article className="wood-card wood-card--cherry">
              <div className="wood-card__swatch" />
              <h3>Black Cherry</h3>
              <p>Pinkish blonde when fresh, ripening to a warm rust. Pieces grow more beautiful over time.</p>
            </article>
            <article className="wood-card wood-card--maple">
              <div className="wood-card__swatch" />
              <h3>Hard Maple</h3>
              <p>Cream-white with a tight, even grain. Our choice for surfaces that need to take a beating.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container cta__inner">
          <h2>Commission a piece for your home.</h2>
          <p>Tell us what you're imagining. We'll sketch it back within a week.</p>
          <Link to="/contact" className="btn">
            Start a conversation →
          </Link>
        </div>
      </section>
    </main>
  )
}

function ChairArt() {
  return (
    <svg viewBox="0 0 120 120" width="100%" height="100%">
      <defs>
        <linearGradient id="walnutG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7a4a2c" />
          <stop offset="100%" stopColor="#3a2210" />
        </linearGradient>
      </defs>
      <rect x="34" y="20" width="50" height="50" rx="6" fill="url(#walnutG)" />
      <rect x="28" y="62" width="62" height="12" rx="3" fill="url(#walnutG)" />
      <rect x="34" y="74" width="5" height="28" rx="2" fill="#3a2210" />
      <rect x="79" y="74" width="5" height="28" rx="2" fill="#3a2210" />
      <rect x="40" y="86" width="38" height="3" fill="#3a2210" />
    </svg>
  )
}

function TableArt() {
  return (
    <svg viewBox="0 0 120 120" width="100%" height="100%">
      <defs>
        <linearGradient id="oakG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d6b07c" />
          <stop offset="100%" stopColor="#a07a4a" />
        </linearGradient>
      </defs>
      <rect x="14" y="50" width="92" height="10" rx="3" fill="url(#oakG)" />
      <rect x="22" y="60" width="6" height="42" rx="2" fill="#7a5a32" />
      <rect x="92" y="60" width="6" height="42" rx="2" fill="#7a5a32" />
      <rect x="22" y="98" width="76" height="4" rx="1.5" fill="#7a5a32" />
    </svg>
  )
}

function SideboardArt() {
  return (
    <svg viewBox="0 0 120 120" width="100%" height="100%">
      <defs>
        <linearGradient id="cherryG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#b56a4f" />
          <stop offset="100%" stopColor="#7a3c25" />
        </linearGradient>
      </defs>
      <rect x="14" y="36" width="92" height="56" rx="4" fill="url(#cherryG)" />
      <rect x="20" y="42" width="36" height="44" rx="2" fill="rgba(0,0,0,0.18)" />
      <rect x="64" y="42" width="36" height="44" rx="2" fill="rgba(0,0,0,0.18)" />
      <circle cx="38" cy="64" r="1.8" fill="#f3d6a0" />
      <circle cx="82" cy="64" r="1.8" fill="#f3d6a0" />
      <rect x="22" y="92" width="6" height="12" rx="2" fill="#5a2a18" />
      <rect x="92" y="92" width="6" height="12" rx="2" fill="#5a2a18" />
    </svg>
  )
}

export default Home
