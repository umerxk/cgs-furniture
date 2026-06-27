import { useState } from 'react'
import './Contact.css'

const initial = {
  name: '',
  email: '',
  phone: '',
  interest: 'office',
  budget: '',
  message: '',
}

function Contact() {
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const update = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }))
    setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Please tell us your name.'
    if (!form.email.trim()) e.email = 'We need an email to reply.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'That email looks off.'
    if (!form.message.trim() || form.message.trim().length < 12) {
      e.message = 'A few sentences help us help you.'
    }
    return e
  }

  const onSubmit = (event) => {
    event.preventDefault()
    const e = validate()
    if (Object.keys(e).length) {
      setErrors(e)
      return
    }

    const subject = encodeURIComponent(`New enquiry — ${form.name}`)
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone || '—'}\nInterest: ${form.interest}\nBudget: ${form.budget || '—'}\n\nMessage:\n${form.message}`,
    )
    window.location.href = `mailto:info@cgsfurniture.com?subject=${subject}&body=${body}`

    setSent(true)
    setForm(initial)
  }

  return (
    <main className="contact">
      <section className="page-hero contact__hero">
        <div className="container">
          <span className="eyebrow">Get in touch</span>
          <h1>Let's discuss your project.</h1>
          <p>
            Tell us about your requirements — whether it's an office fit-out,
            hospital furnishing, hotel interior, or custom joinery. Our team
            will respond promptly with a tailored solution.
          </p>
        </div>
      </section>

      <section className="contact__main">
        <div className="container contact__grid">
          <aside className="contact__info">
            <div className="info-card">
              <span className="eyebrow">Email</span>
              <a href="mailto:info@cgsfurniture.com" className="info-card__link">
                info@cgsfurniture.com
              </a>
            </div>

            <div className="info-card">
              <span className="eyebrow">Address</span>
              <p>
                Office No. 123, Building No. 101<br />
                Malick Abdullah, Hor Al Anz<br />
                Deira, Dubai, UAE
              </p>
            </div>

            <div className="info-card">
              <span className="eyebrow">Phone</span>
              <a href="tel:+971509805513" className="info-card__link">
                +971 50 980 5513
              </a>
            </div>

            <div className="info-card info-card--accent">
              <span className="eyebrow">Project services</span>
              <p>
                Budget planning, value optimisation, furniture assessment,
                project coordination, manufacturing, delivery, and after-sales
                support — all under one roof.
              </p>
            </div>
          </aside>

          <form className="contact__form" onSubmit={onSubmit} noValidate>
            {sent && (
              <div className="form__sent">
                Thank you — your message is on its way to us.
              </div>
            )}

            <div className="field-row">
              <label className={errors.name ? 'field field--error' : 'field'}>
                <span>Your name</span>
                <input
                  type="text"
                  value={form.name}
                  onChange={update('name')}
                  placeholder="Ahmed Al Rashidi"
                />
                {errors.name && <em>{errors.name}</em>}
              </label>

              <label className={errors.email ? 'field field--error' : 'field'}>
                <span>Email</span>
                <input
                  type="email"
                  value={form.email}
                  onChange={update('email')}
                  placeholder="ahmed@company.ae"
                />
                {errors.email && <em>{errors.email}</em>}
              </label>
            </div>

            <div className="field-row">
              <label className="field">
                <span>Phone (optional)</span>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={update('phone')}
                  placeholder="+971 50 000 0000"
                />
              </label>

              <label className="field">
                <span>I'm interested in</span>
                <select value={form.interest} onChange={update('interest')}>
                  <option value="office">Office furniture & fit-out</option>
                  <option value="hospital">Hospital & medical furniture</option>
                  <option value="hotel">Hotel & hospitality furniture</option>
                  <option value="school">School & education furniture</option>
                  <option value="home">Home & residential furniture</option>
                  <option value="doors">Doors & joinery</option>
                  <option value="other">Other enquiry</option>
                </select>
              </label>
            </div>

            <label className="field">
              <span>Approx. budget (optional)</span>
              <input
                type="text"
                value={form.budget}
                onChange={update('budget')}
                placeholder="AED 50,000 – AED 200,000"
              />
            </label>

            <label className={errors.message ? 'field field--error' : 'field'}>
              <span>Tell us about your project</span>
              <textarea
                rows="6"
                value={form.message}
                onChange={update('message')}
                placeholder="Describe your project — the space, quantity, specifications, timeline, and any specific requirements..."
              />
              {errors.message && <em>{errors.message}</em>}
            </label>

            <button type="submit" className="btn form__submit">
              Send to info@cgsfurniture.com →
            </button>

            <p className="form__note">
              Or write to us directly at{' '}
              <a href="mailto:info@cgsfurniture.com">info@cgsfurniture.com</a>.
              We read every message ourselves.
            </p>
          </form>
        </div>
      </section>

      <section className="faq">
        <div className="container">
          <div className="section__head">
            <span className="eyebrow">Common questions</span>
            <h2>Things people often ask first.</h2>
          </div>

          <div className="faq__grid">
            <article>
              <h3>Do you serve projects across the UAE?</h3>
              <p>Yes — we serve residential, commercial, hospitality, educational, healthcare, and institutional projects throughout the UAE and the wider GCC region.</p>
            </article>
            <article>
              <h3>Can you handle large-scale projects?</h3>
              <p>Absolutely. Our modern manufacturing facilities and four production divisions are capable of delivering both standard and customised furniture solutions for projects of any scale.</p>
            </article>
            <article>
              <h3>Do you provide installation services?</h3>
              <p>Yes. We offer full logistics and installation services, including full truckload shipments and on-site installation across various locations.</p>
            </article>
            <article>
              <h3>Do you offer after-sales support?</h3>
              <p>Always. We provide ongoing customer support, maintenance guidance, and responsive service to ensure long-term product performance and satisfaction.</p>
            </article>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Contact
