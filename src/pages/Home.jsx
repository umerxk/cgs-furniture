import { Link } from 'react-router-dom'
import './Home.css'

const allImages = import.meta.glob('../assets/images/*.{jpg,png}', { eager: true })
const getImg = (n, ext = 'jpg') => allImages[`../assets/images/${n}.${ext}`]?.default

const sectors = [
  {
    name: 'Commercial Projects',
    desc: 'Offices, corporate fit-outs, workstations, conference rooms, and executive interiors crafted to the highest specification.',
    tone: 'walnut',
    imgNum: 6,
  },
  {
    name: 'Medical Projects',
    desc: 'Durable, hygienic hospital and healthcare furniture designed to meet the demanding standards of medical environments.',
    tone: 'oak',
    imgNum: 10,
  },
  {
    name: 'Hospitality Projects',
    desc: 'Hotel rooms, restaurants, and leisure facilities furnished with elegant, long-lasting solutions tailored to each property.',
    tone: 'cherry',
    imgNum: 8,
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
            <p className="eyebrow">UAE-Based Manufacturer &amp; Supplier</p>
            <h1>
              Design. Build. <em>Challenge.</em>
            </h1>
            <p className="hero__lede">
              C G S Furniture LLC is a leading manufacturer and supplier of premium
              steel and wooden furniture for residential, commercial, hospitality,
              educational, healthcare, and institutional sectors across the UAE and
              the wider GCC region.
            </p>
            <div className="hero__actions">
              <Link to="/collection" className="btn">
                Our Services →
              </Link>
              <Link to="/craftsmanship" className="btn btn--ghost">
                Manufacturing
              </Link>
            </div>

            <ul className="hero__stats">
              <li>
                <strong>6+</strong>
                <span>Industry sectors</span>
              </li>
              <li>
                <strong>4</strong>
                <span>Production divisions</span>
              </li>
              <li>
                <strong>UAE &amp; GCC</strong>
                <span>Market reach</span>
              </li>
            </ul>
          </div>

          <div className="hero__art">
            <img src={getImg(63)} alt="CGS Furniture project showcase" className="hero__img" />
            <span className="hero__tag hero__tag--top">Steel &amp; Wood Manufacturing</span>
            <span className="hero__tag hero__tag--bottom">Interior Fit-Out · Joinery · Design</span>
          </div>
        </div>
      </section>

      <section className="section featured">
        <div className="container">
          <div className="section__head">
            <span className="eyebrow">Project sectors</span>
            <h2>Trusted across every sector.</h2>
            <p>
              From corporate headquarters to world-class hospitals and luxury hotels,
              C G S Furniture delivers tailored furnishing solutions that meet the
              unique demands of every environment.
            </p>
          </div>

          <div className="featured__grid">
            {sectors.map((item) => (
              <article className={`piece piece--${item.tone}`} key={item.name}>
                <div className="piece__art">
                  <img src={getImg(item.imgNum)} alt={item.name} />
                </div>
                <div className="piece__meta">
                  <h3>{item.name}</h3>
                  <p className="piece__wood">{item.desc}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="featured__cta">
            <Link to="/collection" className="btn btn--ghost">
              View all services
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--cream story">
        <div className="container story__inner">
          <div className="story__copy">
            <span className="eyebrow">Integrated manufacturing excellence</span>
            <h2>One partner, end-to-end.</h2>
            <p>
              Our strength lies in our ability to integrate every stage of the
              furniture manufacturing process — from sourcing premium raw materials
              to designing, manufacturing, and delivering high-quality solutions
              that meet our clients' evolving needs.
            </p>
            <p>
              This integrated approach enables us to maintain strict quality
              standards, optimise production efficiency, and provide comprehensive
              furnishing and interior solutions under one roof.
            </p>
            <Link to="/craftsmanship" className="btn">
              Our manufacturing →
            </Link>
          </div>

          <figure className="story__quote">
            <blockquote>
              "We continuously invest in modern manufacturing techniques, quality
              control systems, and skilled personnel to ensure that every product
              reflects the highest standards of workmanship and performance."
            </blockquote>
            <figcaption>— Hannaan Yaaseen, Chief Executive Officer</figcaption>
          </figure>
        </div>
      </section>

      <section className="section materials">
        <div className="container">
          <div className="section__head">
            <span className="eyebrow">Production divisions</span>
            <h2>Four specialised manufacturing sections.</h2>
            <p>
              C G S Furniture operates modern manufacturing facilities equipped
              with advanced machinery and skilled craftsmen across four dedicated
              production divisions.
            </p>
          </div>

          <div className="materials__grid">
            <article className="wood-card wood-card--walnut">
              <div className="wood-card__swatch">
                <img src={getImg(21)} alt="Laminate wood manufacturing" />
              </div>
              <h3>Laminate Wood Section</h3>
              <p>Advanced panel cutting, CNC processing, edge banding, and boring for precision wooden furniture components.</p>
            </article>
            <article className="wood-card wood-card--oak">
              <div className="wood-card__swatch">
                <img src={getImg(22)} alt="Aluminum section warehouse" />
              </div>
              <h3>Aluminum Section</h3>
              <p>Dedicated aluminium fabrication for office partitions and interior applications with precision architectural finishing.</p>
            </article>
            <article className="wood-card wood-card--cherry">
              <div className="wood-card__swatch">
                <img src={getImg(23)} alt="Metal section warehouse" />
              </div>
              <h3>Metal Section</h3>
              <p>High-quality iron and steel components enhancing structural strength, durability, and aesthetic value of finished products.</p>
            </article>
            <article className="wood-card wood-card--maple">
              <div className="wood-card__swatch">
                <img src={getImg(11)} alt="Solid wood doors" />
              </div>
              <h3>Solid Wood Section</h3>
              <p>Premium doors, executive office furniture, and luxury interiors requiring superior craftsmanship and natural wood materials.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container cta__inner">
          <h2>Ready to start your project?</h2>
          <p>Tell us your requirements and our team will respond promptly with a tailored solution.</p>
          <Link to="/contact" className="btn">
            Get in touch →
          </Link>
        </div>
      </section>
    </main>
  )
}

export default Home
