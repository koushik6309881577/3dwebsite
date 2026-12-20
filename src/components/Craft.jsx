import { Link } from 'react-router-dom'

const items = [
  { img: '/assets/details/exploded', k: 'Watchmaking craftsmanship', t: 'Assembled, never manufactured', p: 'Over 300 components are assembled, regulated and tested by hand.', size: 'a' },
  { img: '/assets/details/movement', k: 'Mechanical movement', t: 'A calibre in motion', p: 'Rubies, steel and a gold rotor, balanced to the tick.', size: 'b' },
  { img: '/assets/details/bezel', k: 'Precision components', t: 'Cut to the micron', p: 'Every flute and edge is machined, then verified under magnification.', size: 'c' },
  { img: '/assets/details/bracelet', k: 'Polished gold finishing', t: 'Satin against mirror', p: 'Alternating finishes create depth, a contrast only the human hand can achieve.', size: 'c' },
  { img: '/assets/details/dial', k: 'Attention to detail', t: 'The last one percent', p: 'Markers, hands and printing are inspected at ten-times magnification.', size: 'd' },
]

export default function Craft() {
  return (
    <section id="craftsmanship" className="craft">
      <div className="section-head" data-reveal>
        <p className="eyebrow">Craftsmanship</p>
        <h2>The hand behind the hands</h2>
      </div>
      <div className="craft-grid">
        {items.map((it) => (
          <figure key={it.k} className={`craft-item ${it.size}`} data-reveal>
            <div className="craft-img">
              <picture>
                <source srcSet={`${it.img}.webp`} type="image/webp" />
                <img src={`${it.img}.jpg`} alt={it.k} loading="lazy" />
              </picture>
            </div>
            <figcaption>
              <span>{it.k}</span>
              <h3>{it.t}</h3>
              <p>{it.p}</p>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="cta-row"><Link to="/craftsmanship" className="btn">Enter the atelier</Link></div>
    </section>
  )
}
