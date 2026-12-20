import { Link } from 'react-router-dom'
import CropVideo from '../components/CropVideo.jsx'

const chapters = [
  ['01', 'Design', '/assets/details/main', 'Every Aurelion begins as a drawing. Proportions are argued over for months: the curve of a lug, the weight of a bezel, the shadow a marker casts.'],
  ['02', 'Movement', '/assets/details/movement', 'Hundreds of components (steel, rubies, a gold rotor) are assembled by one watchmaker and regulated until the beat is steady as a pulse.'],
  ['03', 'Dial', '/assets/details/dial', 'Sunray-brushed gold, hand-applied diamond markers, hands polished to a mirror. The dial is where the watch meets the eye.'],
  ['04', 'Gold finishing', '/assets/details/bracelet', 'Satin against mirror, link by link. The alternating finishes create the depth that only the human hand can achieve.'],
  ['05', 'Bezel & case', '/assets/details/bezel', 'Each flute is cut and polished so that light breaks in a fine, rhythmic pattern, the signature of the house.'],
]

const numbers = [['1,000+', 'hours of craft per calibre'], ['300+', 'components, assembled by hand'], ['0.01 mm', 'component tolerance'], ['10×', 'magnification inspection']]

export default function Craftsmanship() {
  return (
    <>
      <section className="pghero tall film-hero">
        <CropVideo className="fill" />
        <div className="pghero-shade" aria-hidden="true" />
        <div className="pghero-copy">
          <p className="eyebrow">Craftsmanship</p>
          <h1>THE HAND<br />BEHIND THE HANDS</h1>
          <p className="lead">Nothing here is manufactured. Everything is made.</p>
        </div>
        <div className="hero-scroll" aria-hidden="true"><span>Scroll</span><i /></div>
      </section>

      <section className="chapters">
        {chapters.map(([n, t, img, p], i) => (
          <article key={n} className={`chapter ${i % 2 ? 'flip' : ''}`}>
            <div className="chapter-img" data-reveal>
              <picture>
                <source srcSet={`${img}.webp`} type="image/webp" />
                <img src={`${img}.jpg`} alt={t} loading="lazy" />
              </picture>
            </div>
            <div className="chapter-copy" data-reveal>
              <span className="chapter-n">{n}</span>
              <h2>{t}</h2>
              <p>{p}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="numbers">
        {numbers.map(([b, s]) => <div key={b} data-reveal><b>{b}</b><span>{s}</span></div>)}
      </section>

      <section className="band" data-reveal>
        <p className="eyebrow">The atelier</p>
        <h2>Visit the workshop</h2>
        <p className="lead center">Private atelier visits are available by appointment in Geneva.</p>
        <div className="cta-row"><Link to="/contact" className="btn btn-solid">Book a visit</Link></div>
      </section>
    </>
  )
}
