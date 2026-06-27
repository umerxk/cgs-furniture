import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import './Collection.css'

const allImages = import.meta.glob('../assets/images/*.{jpg,png}', { eager: true })
const getImg = (n, ext = 'jpg') => allImages[`../assets/images/${n}.${ext}`]?.default

const services = [
  { id: 1, name: 'Office Furniture', cat: 'commercial', desc: 'Steel & wooden workstations, executive desks, conference tables, and storage systems', tone: 'walnut', imgNum: 6 },
  { id: 2, name: 'Home Furniture', cat: 'residential', desc: 'Bedroom sets, living room furniture, wardrobes, and custom home furnishing solutions', tone: 'oak', imgNum: 7 },
  { id: 3, name: 'Hotel Furniture', cat: 'hospitality', desc: 'Guest room furniture, lobby seating, restaurant tables, and complete hotel fit-outs', tone: 'cherry', imgNum: 8 },
  { id: 4, name: 'School Furniture', cat: 'education', desc: 'Classroom desks, student chairs, laboratory benches, and library furnishings', tone: 'maple', imgNum: 9 },
  { id: 5, name: 'Hospital Furniture', cat: 'healthcare', desc: 'Medical-grade beds, patient room furniture, nursing stations, and clinical storage', tone: 'oak', imgNum: 10 },
  { id: 6, name: 'Doors', cat: 'commercial', desc: 'Solid wood and engineered doors for residential, commercial, and institutional projects', tone: 'walnut', imgNum: 11 },
  { id: 7, name: 'Interior Design', cat: 'commercial', desc: 'Comprehensive interior design consultancy integrating furniture, materials, and décor', tone: 'cherry', imgNum: 60 },
  { id: 8, name: 'Interior Fit-Out', cat: 'commercial', desc: 'End-to-end fit-out services including joinery, partitions, ceilings, and flooring', tone: 'walnut', imgNum: 14 },
  { id: 9, name: 'Joinery', cat: 'residential', desc: 'Custom joinery works including cabinets, shelving, built-in units, and woodwork finishes', tone: 'oak', imgNum: 16 },
]

const categories = [
  { key: 'all', label: 'All services' },
  { key: 'commercial', label: 'Commercial' },
  { key: 'residential', label: 'Residential' },
  { key: 'hospitality', label: 'Hospitality' },
  { key: 'healthcare', label: 'Healthcare' },
  { key: 'education', label: 'Education' },
]

const psSteps = [
  {
    n: '01',
    title: 'Consultation & Assessment',
    body: 'We begin with a detailed consultation to understand your space, budget, timeline, and specific requirements — covering furniture assessment, quantity take-offs, and value-optimisation strategies.',
  },
  {
    n: '02',
    title: 'Design & Specification',
    body: 'Our design team develops detailed furniture layouts, finish schedules, and specification documents. We present material samples and 3D references to align on the final solution before production begins.',
  },
  {
    n: '03',
    title: 'Manufacturing',
    body: 'Approved designs move to our four production divisions — laminate wood, aluminium, metal, and solid wood — where each item is manufactured to specification under strict quality control.',
  },
  {
    n: '04',
    title: 'Delivery & Logistics',
    body: 'We manage full logistics including packing, loading, and full truckload delivery to your site. Our team coordinates schedules to minimise disruption to your project timeline.',
  },
  {
    n: '05',
    title: 'Installation & After-Sales',
    body: 'Professional on-site installation is carried out by our trained teams. Post-handover, we provide ongoing maintenance guidance, warranty support, and responsive after-sales service.',
  },
]

function Collection() {
  const [active, setActive] = useState('all')

  const visible = useMemo(
    () => (active === 'all' ? services : services.filter((p) => p.cat === active)),
    [active],
  )

  return (
    <main className="collection">
      <section className="page-hero">
        <div className="container page-hero__inner">
          <span className="eyebrow">What we do</span>
          <h1>Services</h1>
          <p>
            We manufacture wooden and metal products in our factory and work in
            all specialities related to furniture — from office fit-outs to
            hospital equipment and luxury hotel interiors.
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
                <img src={getImg(p.imgNum)} alt={p.name} loading="lazy" />
                <span className="item__category">{p.cat}</span>
              </div>
              <div className="item__meta">
                <div>
                  <h3>{p.name}</h3>
                  <p className="item__wood">{p.desc}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* PROJECT SERVICES */}
      <section className="section section--cream ps">
        <div className="container">
          <div className="ps__inner">
            <div className="ps__copy">
              <span className="eyebrow">Project services</span>
              <h2>From brief to final delivery.</h2>
              <p>
                Our project service model ensures complete accountability at
                every stage — from initial brief through manufacturing, logistics,
                on-site installation, and long-term after-sales support. One
                partner, full ownership.
              </p>

              <ol className="ps__steps">
                {psSteps.map((s) => (
                  <li className="ps__step" key={s.n}>
                    <span className="ps__step-n">{s.n}</span>
                    <div>
                      <strong>{s.title}</strong>
                      <p>{s.body}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <Link to="/contact" className="btn">Start your project →</Link>
            </div>

            <div className="ps__photos">
              <div className="ps__photo ps__photo--top">
                <img src={getImg(17)} alt="CGS project team in consultation" loading="lazy" />
              </div>
              <div className="ps__photo ps__photo--bottom">
                <img src={getImg(25)} alt="On-site furniture installation" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CUSTOM CTA */}
      <section className="custom">
        <div className="container custom__inner">
          <div>
            <span className="eyebrow">Custom projects</span>
            <h2>Have a specific project in mind?</h2>
            <p>
              Our experienced team works closely with clients from initial
              consultation through final delivery — managing specifications,
              timelines, and budget requirements every step of the way.
            </p>
          </div>
          <Link to="/contact" className="btn">Request a quote →</Link>
        </div>
      </section>
    </main>
  )
}

export default Collection
