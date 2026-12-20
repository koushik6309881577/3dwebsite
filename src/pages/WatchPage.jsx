import { Link, Navigate, useParams } from 'react-router-dom'
import { watches } from '../data.js'

export default function WatchPage() {
  const { slug } = useParams()
  const i = watches.findIndex((w) => w.slug === slug)
  if (i < 0) return <Navigate to="/collections" replace />
  const w = watches[i]
  const prev = watches[(i + watches.length - 1) % watches.length]
  const next = watches[(i + 1) % watches.length]

  return (
    <div className="wp" style={{ '--accent': w.accent, '--glow': w.glow }}>
      <section className="wp-hero">
        <div className="wp-ghost" aria-hidden="true" data-parallax="-0.1">{w.brand.toUpperCase()}</div>
        <div className="wp-glow" aria-hidden="true" />
        <figure className="wp-img">
          <picture>
            <source srcSet={w.webp} type="image/webp" />
            <img src={w.jpg} alt={`${w.brand} ${w.model}`} width="840" height="1200" fetchpriority="high" />
          </picture>
        </figure>
        <div className="wp-info">
          <Link to="/collections" className="wp-back">← Collection</Link>
          <p className="wp-brand">{w.brand}</p>
          <h1>{w.model}</h1>
          <p className="wp-line">{w.line}</p>
          <p className="wp-price">{w.price}</p>
          <p className="wp-desc">{w.desc}</p>
          <div className="cta-row left">
            <Link to={`/contact?watch=${w.slug}`} className="btn btn-solid">Request private viewing</Link>
          </div>
        </div>
      </section>

      <section className="wp-spec">
        <div data-reveal>
          <p className="eyebrow">Specification</p>
          <h2>{w.model}</h2>
        </div>
        <dl data-reveal>
          {w.table.map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
      </section>

      <section className="wp-quote" data-reveal>
        <p>“{w.line}.”</p>
      </section>

      <section className="wp-nav">
        {[[prev, 'Previous'], [next, 'Next']].map(([x, label]) => (
          <Link key={x.slug} to={`/watch/${x.slug}`} className="wp-nav-item" style={{ '--accent': x.accent }}>
            <img src={x.jpg} alt="" loading="lazy" />
            <span><small>{label}</small><b>{x.brand}</b><i>{x.model}</i></span>
          </Link>
        ))}
      </section>
    </div>
  )
}
