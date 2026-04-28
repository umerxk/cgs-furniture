import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import './Collection.css'

const pieces = [
  { id: 1, name: 'Aldwin Lounge Chair', cat: 'seating', wood: 'American Walnut', price: 5400, art: 'chair', tone: 'walnut' },
  { id: 2, name: 'Hearth Dining Table', cat: 'tables', wood: 'Reclaimed White Oak', price: 11900, art: 'table', tone: 'oak' },
  { id: 3, name: 'Brookside Sideboard', cat: 'storage', wood: 'Solid Cherry', price: 10600, art: 'sideboard', tone: 'cherry' },
  { id: 4, name: 'Linden Bench', cat: 'seating', wood: 'Hard Maple', price: 3600, art: 'bench', tone: 'maple' },
  { id: 5, name: 'Forrester Bookcase', cat: 'storage', wood: 'White Oak', price: 7900, art: 'bookcase', tone: 'oak' },
  { id: 6, name: 'Glade Coffee Table', cat: 'tables', wood: 'Walnut & Brass', price: 6000, art: 'coffee', tone: 'walnut' },
  { id: 7, name: 'Wren Rocking Chair', cat: 'seating', wood: 'Black Cherry', price: 6800, art: 'rocker', tone: 'cherry' },
  { id: 8, name: 'Foxglove Desk', cat: 'tables', wood: 'White Oak & Leather', price: 10200, art: 'desk', tone: 'oak' },
  { id: 9, name: 'Hollow Dresser', cat: 'storage', wood: 'American Walnut', price: 12500, art: 'dresser', tone: 'walnut' },
]

const categories = [
  { key: 'all', label: 'All pieces' },
  { key: 'seating', label: 'Seating' },
  { key: 'tables', label: 'Tables' },
  { key: 'storage', label: 'Storage' },
]

function Collection() {
  const [active, setActive] = useState('all')

  const visible = useMemo(
    () => (active === 'all' ? pieces : pieces.filter((p) => p.cat === active)),
    [active],
  )

  return (
    <main className="collection">
      <section className="page-hero">
        <div className="container page-hero__inner">
          <span className="eyebrow">The 2026 catalog</span>
          <h1>Collection</h1>
          <p>
            Twenty-two designs across seating, tables, and storage — each one
            made to order in our Al Quoz workshop. Lead times typically run
            8–14 weeks.
          </p>
        </div>
      </section>

      <section className="filters">
        <div className="container filters__inner">
          {categories.map((c) => (
            <button
              key={c.key}
              className={`chip ${active === c.key ? 'chip--active' : ''}`}
              onClick={() => setActive(c.key)}
            >
              {c.label}
            </button>
          ))}
        </div>
      </section>

      <section className="catalog">
        <div className="container catalog__grid">
          {visible.map((p) => (
            <article className={`item item--${p.tone}`} key={p.id}>
              <div className="item__art">
                <PieceArt kind={p.art} />
                <span className="item__category">{p.cat}</span>
              </div>
              <div className="item__meta">
                <div>
                  <h3>{p.name}</h3>
                  <p className="item__wood">{p.wood}</p>
                </div>
                <p className="item__price">AED {p.price.toLocaleString()}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="custom">
        <div className="container custom__inner">
          <div>
            <span className="eyebrow">Custom commissions</span>
            <h2>Don't see what you're imagining?</h2>
            <p>
              Roughly half of what leaves the workshop is custom. Bring us a
              dimension, a sketch, a photo from your grandmother's house — we
              will draft the piece together.
            </p>
          </div>
          <Link to="/contact" className="btn">Start a commission →</Link>
        </div>
      </section>
    </main>
  )
}

function PieceArt({ kind }) {
  switch (kind) {
    case 'chair':
      return (
        <svg viewBox="0 0 120 120">
          <rect x="34" y="20" width="50" height="50" rx="6" fill="#5a3520" />
          <rect x="28" y="62" width="62" height="12" rx="3" fill="#6e4325" />
          <rect x="34" y="74" width="5" height="28" fill="#3a2210" />
          <rect x="79" y="74" width="5" height="28" fill="#3a2210" />
        </svg>
      )
    case 'table':
      return (
        <svg viewBox="0 0 120 120">
          <rect x="14" y="50" width="92" height="10" rx="3" fill="#a07a4a" />
          <rect x="22" y="60" width="6" height="42" fill="#7a5a32" />
          <rect x="92" y="60" width="6" height="42" fill="#7a5a32" />
        </svg>
      )
    case 'sideboard':
      return (
        <svg viewBox="0 0 120 120">
          <rect x="14" y="36" width="92" height="56" rx="4" fill="#7a3c25" />
          <line x1="60" y1="42" x2="60" y2="86" stroke="#3a1a0e" strokeWidth="1.5" />
          <circle cx="44" cy="64" r="2" fill="#f3d6a0" />
          <circle cx="76" cy="64" r="2" fill="#f3d6a0" />
        </svg>
      )
    case 'bench':
      return (
        <svg viewBox="0 0 120 120">
          <rect x="14" y="58" width="92" height="10" rx="2" fill="#d6b988" />
          <rect x="22" y="68" width="5" height="32" fill="#a08458" />
          <rect x="93" y="68" width="5" height="32" fill="#a08458" />
        </svg>
      )
    case 'bookcase':
      return (
        <svg viewBox="0 0 120 120">
          <rect x="22" y="14" width="76" height="92" rx="3" fill="#a07a4a" />
          <rect x="28" y="20" width="64" height="20" fill="#faf6ef" />
          <rect x="28" y="44" width="64" height="20" fill="#faf6ef" />
          <rect x="28" y="68" width="64" height="20" fill="#faf6ef" />
          <rect x="32" y="22" width="3" height="16" fill="#7a5a32" />
          <rect x="40" y="22" width="3" height="16" fill="#7a5a32" />
          <rect x="48" y="22" width="3" height="16" fill="#7a5a32" />
        </svg>
      )
    case 'coffee':
      return (
        <svg viewBox="0 0 120 120">
          <rect x="18" y="60" width="84" height="8" rx="3" fill="#5a3520" />
          <rect x="22" y="68" width="6" height="32" fill="#3a2210" />
          <rect x="92" y="68" width="6" height="32" fill="#3a2210" />
          <rect x="50" y="68" width="20" height="3" fill="#b08a4c" />
        </svg>
      )
    case 'rocker':
      return (
        <svg viewBox="0 0 120 120">
          <rect x="36" y="20" width="44" height="48" rx="6" fill="#7a3c25" />
          <rect x="30" y="60" width="56" height="10" rx="3" fill="#5a2a18" />
          <path d="M20 100 Q60 80 100 100" stroke="#3a1a0e" strokeWidth="3" fill="none" />
        </svg>
      )
    case 'desk':
      return (
        <svg viewBox="0 0 120 120">
          <rect x="14" y="48" width="92" height="10" rx="3" fill="#a07a4a" />
          <rect x="20" y="58" width="34" height="42" fill="#7a5a32" />
          <rect x="22" y="64" width="30" height="6" fill="#5a3a18" />
          <rect x="22" y="74" width="30" height="6" fill="#5a3a18" />
          <rect x="92" y="58" width="6" height="42" fill="#7a5a32" />
        </svg>
      )
    case 'dresser':
      return (
        <svg viewBox="0 0 120 120">
          <rect x="20" y="20" width="80" height="84" rx="4" fill="#5a3520" />
          <rect x="26" y="26" width="68" height="18" fill="#3a2210" />
          <rect x="26" y="48" width="68" height="18" fill="#3a2210" />
          <rect x="26" y="70" width="68" height="18" fill="#3a2210" />
          <circle cx="60" cy="35" r="1.6" fill="#f3d6a0" />
          <circle cx="60" cy="57" r="1.6" fill="#f3d6a0" />
          <circle cx="60" cy="79" r="1.6" fill="#f3d6a0" />
        </svg>
      )
    default:
      return null
  }
}

export default Collection
