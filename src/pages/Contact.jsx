import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { watches } from '../data.js'

export default function Contact() {
  const [params] = useSearchParams()
  const [sent, setSent] = useState(false)
  const [watch, setWatch] = useState(params.get('watch') || '')

  const submit = (e) => {
    e.preventDefault()
    // demo only: no backend. Wire this to your form service (Formspree, Resend, etc.).
    setSent(true)
  }

  return (
    <section className="contact">
      <picture className="contact-bg" aria-hidden="true">
        <source srcSet="/assets/hero/hero-watch.webp" type="image/webp" />
        <img src="/assets/hero/hero-watch.jpg" alt="" />
      </picture>
      <div className="contact-grid">
        <div className="contact-copy">
          <p className="eyebrow">Contact</p>
          <h1>Private<br />appointment</h1>
          <p className="lead">Time with a watch should never be rushed. Tell us what you would like to see and our concierge will arrange a private viewing.</p>
          <address>
            <b>Aurelion Maison</b>
            12 Rue du Rhône, 1204 Geneva, Switzerland<br />
            <a href="mailto:concierge@aurelion.example">concierge@aurelion.example</a><br />
            +41 22 000 0000
            <small>Monday–Saturday · 10:00–18:00 · By appointment</small>
          </address>
        </div>

        {sent ? (
          <div className="form thanks" role="status">
            <h2>Thank you</h2>
            <p>Your request has been received. A member of our concierge team will reply within one working day.</p>
          </div>
        ) : (
          <form className="form" onSubmit={submit}>
            <label>Full name<input required name="name" autoComplete="name" /></label>
            <label>Email<input required type="email" name="email" autoComplete="email" /></label>
            <label>Telephone<input type="tel" name="phone" autoComplete="tel" /></label>
            <label>Watch of interest
              <select name="watch" value={watch} onChange={(e) => setWatch(e.target.value)}>
                <option value="">No preference</option>
                {watches.map((w) => <option key={w.slug} value={w.slug}>{w.brand} {w.model}</option>)}
              </select>
            </label>
            <label>Preferred date<input type="date" name="date" /></label>
            <label>Message<textarea name="message" rows="3" /></label>
            <button type="submit" className="btn btn-solid">Request appointment</button>
          </form>
        )}
      </div>
    </section>
  )
}
