import { useState, useMemo } from 'react'
import './Projects.css'

const allImages = import.meta.glob('../assets/images/*.{jpg,png}', { eager: true })
const getImg = (n, ext = 'jpg') => allImages[`../assets/images/${n}.${ext}`]?.default

const projects = [
  // Hotel & Restaurant
  { id: 26, cat: 'hospitality', src: getImg(26), alt: 'Restaurant dining area' },
  { id: 27, cat: 'hospitality', src: getImg(27), alt: 'Restaurant metal partition detail' },
  { id: 28, cat: 'hospitality', src: getImg(28), alt: 'Dining area with decorative screen' },
  { id: 29, cat: 'hospitality', src: getImg(29), alt: 'Bar-height seating arrangement' },
  { id: 30, cat: 'hospitality', src: getImg(30), alt: 'Food court furniture' },
  { id: 31, cat: 'hospitality', src: getImg(31), alt: 'Restaurant table close-up' },
  { id: 32, cat: 'hospitality', src: getImg(32), alt: 'Bar counter with stools' },
  // Office
  { id: 33, cat: 'commercial', src: getImg(33), alt: 'Conference room with oval table' },
  { id: 34, cat: 'commercial', src: getImg(34), alt: 'Executive office setup' },
  { id: 35, cat: 'commercial', src: getImg(35), alt: 'Conference room long table' },
  { id: 36, cat: 'commercial', src: getImg(36), alt: 'Open plan office area' },
  { id: 37, cat: 'commercial', src: getImg(37), alt: 'Office lounge with leather sofas' },
  { id: 38, cat: 'commercial', src: getImg(38), alt: 'Executive desk arrangement' },
  { id: 39, cat: 'commercial', src: getImg(39), alt: 'Boardroom table' },
  { id: 40, cat: 'commercial', src: getImg(40), alt: 'Side table detail' },
  { id: 41, cat: 'commercial', src: getImg(41), alt: 'Premium leather sofa set' },
  // Bedrooms / Residential
  { id: 42, cat: 'residential', src: getImg(42), alt: 'Master bedroom suite' },
  { id: 43, cat: 'residential', src: getImg(43), alt: 'Bed headboard detail' },
  { id: 44, cat: 'residential', src: getImg(44), alt: 'Living room display unit' },
  { id: 45, cat: 'residential', src: getImg(45), alt: 'Wardrobe with mirror panel' },
  { id: 46, cat: 'residential', src: getImg(46), alt: 'Bedside table' },
  { id: 47, cat: 'residential', src: getImg(47), alt: 'Nightstand close-up' },
  { id: 48, cat: 'residential', src: getImg(48), alt: 'Complete bedroom furniture set' },
  { id: 49, cat: 'residential', src: getImg(49), alt: 'Luxury bedroom interior' },
  // Education
  { id: 50, cat: 'education', src: getImg(50), alt: 'Examination hall with cubicles' },
  { id: 51, cat: 'education', src: getImg(51), alt: 'Large examination hall' },
  { id: 52, cat: 'education', src: getImg(52), alt: 'Study cubicle partition' },
  { id: 53, cat: 'education', src: getImg(53), alt: 'Modular partition panels' },
  { id: 54, cat: 'education', src: getImg(54), alt: 'Study station detail' },
  { id: 55, cat: 'education', src: getImg(55), alt: 'Exam cubicle close-up' },
  { id: 56, cat: 'education', src: getImg(56), alt: 'Row of study cubicles' },
  { id: 57, cat: 'education', src: getImg(57), alt: 'Installed study stations' },
  { id: 58, cat: 'education', src: getImg(58), alt: 'Examination hall setup' },
  { id: 59, cat: 'education', src: getImg(59), alt: 'Modern lecture hall' },
  { id: 60, cat: 'education', src: getImg(60), alt: 'Learning lounge with city view' },
  { id: 61, cat: 'education', src: getImg(61), alt: 'Library reading area' },
  { id: 62, cat: 'education', src: getImg(62), alt: 'Study pods corridor' },
]

const categories = [
  { key: 'all', label: 'All Projects' },
  { key: 'commercial', label: 'Office' },
  { key: 'hospitality', label: 'Hotel & Restaurant' },
  { key: 'residential', label: 'Bedrooms' },
  { key: 'education', label: 'Education' },
]

function Projects() {
  const [active, setActive] = useState('all')
  const [lightbox, setLightbox] = useState(null)

  const visible = useMemo(
    () => (active === 'all' ? projects : projects.filter((p) => p.cat === active)),
    [active],
  )

  const catLabel = (key) => categories.find((c) => c.key === key)?.label ?? key

  return (
    <main className="projects">
      <section className="proj-hero">
        <img src={getImg(63)} alt="CGS Furniture project showcase" className="proj-hero__img" />
        <div className="proj-hero__overlay">
          <div className="container">
            <span className="eyebrow">Our work</span>
            <h1>Project Snapshots</h1>
            <p>
              A selection of completed commercial, hospitality, residential, and
              education projects across the UAE.
            </p>
          </div>
        </div>
      </section>

      <section className="proj-filters">
        <div className="container proj-filters__inner">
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

      <section className="proj-gallery">
        <div className="container proj-gallery__grid">
          {visible.map((p) => (
            <figure
              key={p.id}
              className="proj-item"
              onClick={() => setLightbox(p)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && setLightbox(p)}
            >
              <img src={p.src} alt={p.alt} loading="lazy" />
              <figcaption className="proj-item__label">{catLabel(p.cat)}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {lightbox && (
        <div
          className="lightbox"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
        >
          <button
            className="lightbox__close"
            aria-label="Close preview"
            onClick={() => setLightbox(null)}
          >
            &times;
          </button>
          <img
            src={lightbox.src}
            alt={lightbox.alt}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </main>
  )
}

export default Projects
