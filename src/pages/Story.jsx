import { Link } from 'react-router-dom'
import ScrubText from '../components/ScrubText.jsx'

const timeline = [
  ['1887', 'The first atelier', 'A single workbench in Geneva, and a promise: no watch leaves unless its maker would wear it.'],
  ['1936', 'The gold standard', 'Aurelion begins casting and finishing its own gold, controlling every surface from ingot to bracelet.'],
  ['1971', 'The mechanical renaissance', 'While the world turned to quartz, the atelier doubled down on the hand-assembled calibre.'],
  ['2008', 'A new generation of makers', 'An apprenticeship school opens, so the knowledge of the old masters is passed on by hand.'],
  ['2026', 'The Aurelion Collection', 'Six references, one philosophy: timeless craft, infinite prestige.'],
]

export default function Story() {
  return (
    <>
      <section className="pghero tall">
        <picture className="pghero-bg">
          <source srcSet="/assets/brand/boutique.webp" type="image/webp" />
          <img src="/assets/brand/boutique.jpg" alt="" data-parallax="0.15" />
        </picture>
        <div className="pghero-copy">
          <p className="eyebrow">Our Story</p>
          <h1>BEYOND THE<br />MEASURE OF TIME</h1>
          <p className="lead">Since 1887, a house devoted to a single idea: that time deserves to be honoured.</p>
        </div>
        <div className="hero-scroll" aria-hidden="true"><span>Scroll</span><i /></div>
      </section>

      <section className="manifesto">
        <ScrubText>
          A watch is the rare object that is both machine and heirloom. It is wound by hand, worn against the pulse, and handed down long after its maker is gone. We do not build watches to tell time. We build them to outlast it.
        </ScrubText>
      </section>

      <section className="values">
        {[['Precision', 'Tolerances measured in hundredths of a millimetre, verified under ten-times magnification.'], ['Patience', 'More than a thousand hours of craft per calibre. We do not hurry, and neither does time.'], ['Permanence', 'Solid gold, sapphire and steel, chosen to be repaired and passed on, never replaced.']].map(([t, p]) => (
          <div key={t} data-reveal><h3>{t}</h3><p>{p}</p></div>
        ))}
      </section>

      <section className="timeline">
        <div className="section-head" data-reveal><p className="eyebrow">A Legacy in Time</p><h2>Five moments</h2></div>
        <ol>
          {timeline.map(([y, t, p]) => (
            <li key={y} data-reveal>
              <span className="tl-year">{y}</span>
              <div><h3>{t}</h3><p>{p}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <section className="band" data-reveal>
        <p className="eyebrow">The Collection</p>
        <h2>Wear the story</h2>
        <div className="cta-row"><Link to="/collections" className="btn btn-solid">Explore the collection</Link></div>
      </section>
    </>
  )
}
