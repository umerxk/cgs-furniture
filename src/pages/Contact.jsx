import { useState } from 'react'
import './Contact.css'

const initial = {
  name: '',
  email: '',
  phone: '',
  interest: 'commission',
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
          <h1>Let's make something that lasts.</h1>
          <p>
            Tell us about the room, the people, and the piece. We'll reply
            within two business days — usually with a sketch.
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
              <span className="eyebrow">Workshop</span>
              <p>
                Warehouse 14, Street 8<br />
                Al Quoz Industrial 1<br />
                Dubai, UAE
              </p>
              <p className="info-card__hint">By appointment, Sat – Thu</p>
            </div>

            <div className="info-card">
              <span className="eyebrow">Phone</span>
              <a href="tel:+97145551204" className="info-card__link">
                +971 4 555 1204
              </a>
              <p className="info-card__hint">Sun – Thu · 9:00 – 18:00 GST</p>
            </div>

            <div className="info-card info-card--accent">
              <span className="eyebrow">Lead time</span>
              <p>
                Most pieces ship 8 – 14 weeks after a deposit. Custom
                commissions, 12 – 20 weeks.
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
                  placeholder="Jane Greenwood"
                />
                {errors.name && <em>{errors.name}</em>}
              </label>

              <label className={errors.email ? 'field field--error' : 'field'}>
                <span>Email</span>
                <input
                  type="email"
                  value={form.email}
                  onChange={update('email')}
                  placeholder="jane@example.com"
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
                  placeholder="(555) 123 4567"
                />
              </label>

              <label className="field">
                <span>I'm interested in</span>
                <select value={form.interest} onChange={update('interest')}>
                  <option value="commission">A custom commission</option>
                  <option value="catalog">A piece from the catalog</option>
                  <option value="visit">Visiting the workshop</option>
                  <option value="trade">Trade / interior design enquiry</option>
                  <option value="other">Something else</option>
                </select>
              </label>
            </div>

            <label className="field">
              <span>Approx. budget (optional)</span>
              <input
                type="text"
                value={form.budget}
                onChange={update('budget')}
                placeholder="AED 8,000 – AED 20,000"
              />
            </label>

            <label className={errors.message ? 'field field--error' : 'field'}>
              <span>What can we make for you?</span>
              <textarea
                rows="6"
                value={form.message}
                onChange={update('message')}
                placeholder="Tell us about the space, the dimensions you're working with, the wood you love, the people who'll use the piece..."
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
              <h3>Do you ship internationally?</h3>
              <p>Yes — across the GCC, the wider Middle East, the UK, and the EU. We crate every piece in-house at our Al Quoz workshop.</p>
            </article>
            <article>
              <h3>Can I see the wood before you build?</h3>
              <p>Absolutely. We send photos of the actual boards and grain layout before any cut is made.</p>
            </article>
            <article>
              <h3>What's the deposit?</h3>
              <p>50% to begin, 50% before shipping. Custom commissions begin with a paid design phase.</p>
            </article>
            <article>
              <h3>Do you offer repairs?</h3>
              <p>Always. CGS pieces are designed to be refinished and repaired — never thrown away.</p>
            </article>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Contact
