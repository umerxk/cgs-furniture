import { Link } from 'react-router-dom'
import './Craftsmanship.css'

const allImages = import.meta.glob('../assets/images/*.{jpg,png}', { eager: true })
const getImg = (n, ext = 'jpg') => allImages[`../assets/images/${n}.${ext}`]?.default

const steps = [
  {
    n: '01',
    title: 'Laminate Wood Section',
    body: 'Advanced horizontal beam saws for precise panel cutting, CNC machinery for complex wooden components, and high-quality PVC and veneer edge banding to give cabinets a refined, moisture-resistant finish.',
  },
  {
    n: '02',
    title: 'Aluminum Section',
    body: 'A dedicated aluminium division for office partitions and interior applications, equipped with specialised machinery to handle all stages of aluminium fabrication — ensuring precision, strength, and modern architectural finishing.',
  },
  {
    n: '03',
    title: 'Metal Section',
    body: 'The metal division plays a key role in completing furniture manufacturing, particularly for office systems. We use high-quality iron components in various sizes and designs to enhance structural strength, durability, and aesthetic value.',
  },
  {
    n: '04',
    title: 'Solid Wood Section',
    body: 'Our solid wood facility handles high-end and large-scale projects — premium doors, executive office furniture, and finishing works requiring natural wood materials with superior craftsmanship and elegant finishing for luxury interiors.',
  },
]

const innovationItems = [
  {
    img: 12,
    title: 'Auditorium & Lecture Seating',
    body: 'Ergonomic, high-density seating solutions for auditoriums, lecture halls, and conference venues — combining comfort, durability, and efficient space utilisation.',
  },
  {
    img: 13,
    title: 'Office Meeting Pods',
    body: 'Modular acoustic meeting pods designed for modern open-plan offices, providing privacy and focus without permanent construction. Available in multiple configurations.',
  },
  {
    img: 15,
    title: 'Modular Office Cabins',
    body: 'Self-contained modular workspace units that can be rapidly deployed and reconfigured to match evolving business needs — ideal for growing organisations.',
  },
]

const materials = [
  {
    img: 18,
    title: 'Wood & Laminate Finishes',
    body: 'A wide selection of high-pressure laminates, veneer finishes, and MDF cores sourced from certified suppliers. Available in hundreds of textures, grains, and colour tones.',
  },
  {
    img: 19,
    title: 'Edge Banding & Colour Options',
    body: 'Precision PVC and ABS edge banding applied by automated machinery for seamless, durable joins. Our range covers standard woodgrains, solid colours, and premium metallic finishes.',
  },
  {
    img: 20,
    title: 'Upholstery & Fabric Options',
    body: 'Genuine and synthetic leather, commercial-grade fabrics, and high-resilience foam selected for performance and longevity — suitable for hospitality, healthcare, and office applications.',
  },
]

const hsePoints = [
  'Full compliance with UAE Federal Law No. 8 on Labour and all applicable health, safety, and environmental regulations.',
  'Provision of appropriate Personal Protective Equipment (PPE) to all workers at all times on the factory floor.',
  'Regular safety training, toolbox talks, and emergency response drills for all production staff.',
  'Proactive near-miss reporting, incident investigation, and corrective action systems to prevent recurrence.',
  'Zero-incident workplace target supported by scheduled safety inspections and third-party audits.',
  'Clear emergency evacuation procedures, fire safety systems, and first-aid facilities on-site.',
]

const envPoints = [
  'Compliance with UAE Environmental Agency regulations and applicable international environmental standards.',
  'Responsible sourcing of raw materials from verified suppliers with documented sustainability practices.',
  'Systematic reduction of waste generation through lean manufacturing principles and efficient material use.',
  'Segregation and recycling of wood offcuts, metal scrap, cardboard, and plastic packaging on-site.',
  'Controlled use and safe disposal of adhesives, coatings, and chemical products in line with MSDS guidelines.',
  'Ongoing commitment to reducing energy and water consumption across all production activities.',
]

const values = [
  {
    icon: 'tree',
    title: 'Quality assurance',
    body: 'Strict quality control systems at every stage of manufacturing, from material sourcing through to final delivery.',
  },
  {
    icon: 'hand',
    title: 'Skilled craftsmen',
    body: 'Experienced professionals operating modern machinery and applying skilled workmanship across all production divisions.',
  },
  {
    icon: 'shield',
    title: 'HSE compliance',
    body: 'Full compliance with UAE health, safety, and environmental laws, with zero-incident targets and proactive risk management.',
  },
  {
    icon: 'leaf',
    title: 'Environmental responsibility',
    body: 'Committed to minimising environmental impact through responsible resource management, recycling, and sustainable practices.',
  },
]

function Craftsmanship() {
  return (
    <main className="craft">
      {/* HERO */}
      <section className="page-hero craft__hero">
        <div className="container craft__hero-inner">
          <div>
            <span className="eyebrow">Manufacturing</span>
            <h1>Modern facilities, skilled hands, precise results.</h1>
            <p>
              C G S Furniture LLC operates modern manufacturing facilities
              dedicated to the production of high-quality steel and wooden
              furniture, supported by skilled craftsmen, advanced machinery,
              and efficient production processes.
            </p>
          </div>

          <div className="craft__hero-art">
            <img src={getImg(21)} alt="CGS Furniture manufacturing facility" />
          </div>
        </div>
      </section>

      {/* PRODUCTION DIVISIONS */}
      <section className="section process">
        <div className="container">
          <div className="section__head">
            <span className="eyebrow">Production divisions</span>
            <h2>Four specialised manufacturing sections.</h2>
            <p>
              Our manufacturing capabilities enable us to complete projects of
              various sizes while ensuring customer satisfaction, durability,
              and superior workmanship.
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

      {/* INNOVATION */}
      <section className="section section--cream innovation">
        <div className="container">
          <div className="section__head">
            <span className="eyebrow">Innovation</span>
            <h2>Forward-thinking furniture solutions.</h2>
            <p>
              Beyond standard furniture, CGS designs and manufactures innovative
              modular, acoustic, and specialty products for modern commercial and
              institutional environments — solutions that adapt as your business evolves.
            </p>
          </div>

          <div className="inno__grid">
            {innovationItems.map((item) => (
              <article className="inno-card" key={item.title}>
                <div className="inno-card__img">
                  <img src={getImg(item.img)} alt={item.title} loading="lazy" />
                </div>
                <div className="inno-card__body">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* MATERIALS */}
      <section className="section mats">
        <div className="container">
          <div className="section__head">
            <span className="eyebrow">Materials &amp; quality</span>
            <h2>Premium materials, meticulous selection.</h2>
            <p>
              Every product begins with carefully sourced raw materials. We maintain
              extensive stocks of wood laminates, aluminium profiles, steel components,
              and upholstery fabrics — allowing us to match any specification or finish.
            </p>
          </div>

          <div className="mats__grid">
            {materials.map((m) => (
              <article className="mat-card" key={m.title}>
                <div className="mat-card__img">
                  <img src={getImg(m.img)} alt={m.title} loading="lazy" />
                </div>
                <div className="mat-card__body">
                  <h3>{m.title}</h3>
                  <p>{m.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* OUR COMMITMENTS */}
      <section className="section section--cream values">
        <div className="container">
          <div className="section__head">
            <span className="eyebrow">Our commitments</span>
            <h2>What we stand for.</h2>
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

      {/* HSE POLICY */}
      <section className="section hse">
        <div className="container hse__inner">
          <div className="hse__copy">
            <span className="eyebrow">Health, Safety &amp; Environment</span>
            <h2>Safety first. Always.</h2>
            <p>
              C G S Furniture LLC is fully committed to maintaining the highest
              standards of health, safety, and environmental responsibility across
              all operations. We comply with UAE Federal Law and all applicable
              regulations, holding ourselves accountable to zero-incident targets
              and continuous improvement in HSE performance.
            </p>
            <ul className="policy__list">
              {hsePoints.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </div>
          <div className="hse__img">
            <img src={getImg(4)} alt="HSE — Personal Protective Equipment on site" />
          </div>
        </div>
      </section>

      {/* ENVIRONMENTAL POLICY */}
      <section className="section section--cream env">
        <div className="container env__inner">
          <div className="env__img">
            <img src={getImg(5)} alt="Environmental responsibility — premium quality materials" />
          </div>
          <div className="env__copy">
            <span className="eyebrow">Environmental policy</span>
            <h2>Built with the future in mind.</h2>
            <p>
              We recognise that responsible manufacturing extends beyond the
              factory floor. C G S Furniture actively works to minimise its
              environmental footprint through material efficiency, waste reduction,
              and responsible procurement practices aligned with UAE environmental law.
            </p>
            <ul className="policy__list">
              {envPoints.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FACILITY */}
      <section className="section workshop">
        <div className="container workshop__inner">
          <div className="workshop__copy">
            <span className="eyebrow">Our facility</span>
            <h2>Hor Al Anz, Deira, Dubai.</h2>
            <p>
              Our warehouse and manufacturing facility are designed to support
              a smooth and efficient supply chain, ensuring continuous flow of
              materials throughout the production process — built for efficiency,
              safety, and quality control.
            </p>
            <p className="workshop__address">
              Office No. 123, Building No. 101<br />
              Malick Abdullah, Hor Al Anz<br />
              Deira, Dubai, United Arab Emirates
            </p>
            <Link to="/contact" className="btn">Get in touch →</Link>
          </div>

          <div className="workshop__art">
            <div className="workshop__panel workshop__panel--1">
              <img src={getImg(22)} alt="Wood panel warehouse storage" />
            </div>
            <div className="workshop__panel workshop__panel--2">
              <img src={getImg(23)} alt="Timber warehouse" />
            </div>
            <div className="workshop__panel workshop__panel--3">
              <img src={getImg(24)} alt="Furniture logistics" />
            </div>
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
