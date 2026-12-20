import { useRef } from 'react'
import { Link } from 'react-router-dom'

export default function WatchCard({ w, index }) {
  const ref = useRef(null)

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    ref.current.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`)
    ref.current.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`)
  }

  return (
    <article id={`watch-${w.slug}`} className="card" ref={ref} onMouseMove={onMove} style={{ '--accent': w.accent, '--glow': w.glow }}>
      <Link to={`/watch/${w.slug}`} className="card-media" aria-label={`${w.brand} ${w.model}`}>
        <picture>
          <source srcSet={w.webp} type="image/webp" />
          <img src={w.jpg} alt={`${w.brand} ${w.model}`} width="840" height="1200" loading="lazy" />
        </picture>
        <span className="card-glow" aria-hidden="true" />
        <span className="card-sheen" aria-hidden="true" />
        <span className="card-index">{String(index + 1).padStart(2, '0')}</span>
      </Link>
      <div className="card-info">
        <p className="card-brand">{w.brand}</p>
        <h3>{w.model}</h3>
        <p className="card-line">{w.line}</p>
        <ul>{w.specs.map((s) => <li key={s}>{s}</li>)}</ul>
        <div className="card-foot">
          <span className="card-price">{w.price}</span>
          <Link to={`/watch/${w.slug}`}>Discover <i aria-hidden="true">→</i></Link>
        </div>
      </div>
    </article>
  )
}
