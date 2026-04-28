import { Link } from 'react-router-dom'
import './Craftsmanship.css'

const steps = [
  {
    n: '01',
    title: 'Choosing the timber',
    body: 'Every board is hand-picked at the mill before it ships to Dubai. We pass on more wood than we accept — only logs with quiet figure, tight grain, and honest provenance make it through Jebel Ali with us.',
  },
  {
    n: '02',
    title: 'Drying the right way',
    body: 'Boards rest in our climate-controlled warehouse for 18–24 months — critical in a desert climate. Slow drying prevents the cupping, splitting, and movement that haunts mass-produced furniture.',
  },
  {
    n: '03',
    title: 'Cutting joints by hand',
    body: 'Mortise and tenon. Dovetail. Bridle joints. We cut them with mallet and chisel, the same way joiners did three hundred years ago. No screws. No staples. No glue holding things together that shouldn\'t need glue.',
  },
  {
    n: '04',
    title: 'Finishing with oil & wax',
    body: 'Pieces leave with a hand-rubbed finish of pure tung oil and beeswax. The grain stays open and breathable. The wood keeps moving, breathing, and aging — like wood is supposed to.',
  },
]

const values = [
  {
    icon: 'tree',
    title: 'Sourced honestly',
    body: 'FSC-certified hardwood, imported from sustainably managed mills in North America and Europe.',
  },
  {
    icon: 'hand',
    title: 'Made by hand',
    body: 'No CNC. No factory line. Two joiners per piece, start to finish.',
  },
  {
    icon: 'shield',
    title: 'Built to outlast',
    body: 'Lifetime structural warranty. Pieces designed to be repaired, not replaced.',
  },
  {
    icon: 'leaf',
    title: 'Finished cleanly',
    body: 'Plant-based oils and waxes. No polyurethane, no VOCs, no synthetic stains.',
  },
]

function Craftsmanship() {
  return (
    <main className="craft">
      <section className="page-hero craft__hero">
        <div className="container craft__hero-inner">
          <div>
            <span className="eyebrow">Craftsmanship</span>
            <h1>Slow wood, sharp tools, steady hands.</h1>
            <p>
              We're a workshop of seven joiners working out of a converted
              warehouse in Al Quoz. We make about a hundred pieces a year.
              We are in no hurry.
            </p>
          </div>

          <div className="craft__hero-art" aria-hidden="true">
            <svg viewBox="0 0 200 200" width="100%" height="100%">
              <defs>
                <radialGradient id="ringG" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#e8c896" />
                  <stop offset="100%" stopColor="#7a4a2c" />
                </radialGradient>
              </defs>
              <circle cx="100" cy="100" r="92" fill="url(#ringG)" />
              {[80, 70, 58, 46, 32, 18].map((r, i) => (
                <circle
                  key={r}
                  cx="100"
                  cy="100"
                  r={r}
                  fill="none"
                  stroke="rgba(58, 32, 14, 0.35)"
                  strokeWidth={i % 2 ? 0.6 : 1.2}
                />
              ))}
              <circle cx="100" cy="100" r="6" fill="#3a2210" />
            </svg>
          </div>
        </div>
      </section>

      <section className="section process">
        <div className="container">
          <div className="section__head">
            <span className="eyebrow">From log to living room</span>
            <h2>How a CGS piece is made.</h2>
            <p>
              Every chair takes four to six weeks. Every dining table closer to
              ten. Here is what those weeks look like.
            </p>
          </div>

          <ol className="process__steps">
            {steps.map((s) => (
              <li className="step" key={s.n}>
                <span className="step__n">{s.n}</span>
                <div className="step__body">
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--cream values">
        <div className="container">
          <div className="section__head">
            <span className="eyebrow">What we stand on</span>
            <h2>Four promises we keep.</h2>
          </div>

          <div className="values__grid">
            {values.map((v) => (
              <article className="value" key={v.title}>
                <div className="value__icon">
                  <ValueIcon kind={v.icon} />
                </div>
                <h3>{v.title}</h3>
                <p>{v.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section workshop">
        <div className="container workshop__inner">
          <div className="workshop__copy">
            <span className="eyebrow">Visit the workshop</span>
            <h2>Al Quoz, Dubai.</h2>
            <p>
              The warehouse is open by appointment Saturday through Thursday.
              Come walk through the wood library, see pieces in progress, and
              meet the people making them.
            </p>
            <p className="workshop__address">
              Warehouse 14, Street 8<br />
              Al Quoz Industrial 1<br />
              Dubai, United Arab Emirates
            </p>
            <Link to="/contact" className="btn">Book a visit →</Link>
          </div>

          <div className="workshop__art" aria-hidden="true">
            <div className="workshop__panel workshop__panel--1" />
            <div className="workshop__panel workshop__panel--2" />
            <div className="workshop__panel workshop__panel--3" />
          </div>
        </div>
      </section>
    </main>
  )
}

function ValueIcon({ kind }) {
  switch (kind) {
    case 'tree':
      return (
        <svg viewBox="0 0 32 32" width="22" height="22">
          <path d="M16 4 L8 16 L12 16 L6 24 L12 24 L8 28 L24 28 L20 24 L26 24 L20 16 L24 16 Z" fill="currentColor" />
          <rect x="14" y="26" width="4" height="4" fill="currentColor" />
        </svg>
      )
    case 'hand':
      return (
        <svg viewBox="0 0 32 32" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 16 V8 a2 2 0 0 1 4 0 V14" />
          <path d="M14 14 V6 a2 2 0 0 1 4 0 V14" />
          <path d="M18 14 V8 a2 2 0 0 1 4 0 V16" />
          <path d="M22 16 V12 a2 2 0 0 1 4 0 V22 a6 6 0 0 1 -6 6 H14 a4 4 0 0 1 -4 -4 V18 L7 15" />
        </svg>
      )
    case 'shield':
      return (
        <svg viewBox="0 0 32 32" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
          <path d="M16 4 L26 8 V16 C26 22 21 27 16 28 C11 27 6 22 6 16 V8 Z" />
          <path d="M12 16 L15 19 L21 13" strokeLinecap="round" />
        </svg>
      )
    case 'leaf':
      return (
        <svg viewBox="0 0 32 32" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 26 C6 14 14 6 26 6 C26 18 18 26 6 26 Z" />
          <path d="M6 26 L20 12" />
        </svg>
      )
    default:
      return null
  }
}

export default Craftsmanship
