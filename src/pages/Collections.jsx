import { useState } from 'react'
import { Link } from 'react-router-dom'
import WatchCard from '../components/WatchCard.jsx'
import { watches } from '../data.js'

const filters = [['all', 'All'], ['gold', 'Gold'], ['steel', 'Steel'], ['chronograph', 'Chronograph']]

export default function Collections() {
  const [f, setF] = useState('all')
  const list = watches.filter((w) => f === 'all' || w.tags.includes(f))

  return (
    <>
      <section className="pghero">
        <div className="pghero-ghost" aria-hidden="true" data-parallax="-0.15">COLLECTION</div>
        <div className="pghero-copy">
          <p className="eyebrow">The Collection</p>
          <h1>Six icons.<br />One standard.</h1>
          <p className="lead">Each piece chosen for presence: the weight of gold, the discipline of steel, the glow of rose gold on the wrist.</p>
        </div>
      </section>

      <section className="collection tight">
        <div className="filters" role="tablist" aria-label="Filter watches">
          {filters.map(([k, l]) => (
            <button key={k} role="tab" aria-selected={f === k} className={f === k ? 'is-on' : ''} onClick={() => setF(k)}>
              {l} <sup>{k === 'all' ? watches.length : watches.filter((w) => w.tags.includes(k)).length}</sup>
            </button>
          ))}
        </div>
        <div className="grid anim" key={f}>
          {list.map((w) => <div key={w.slug} style={{ '--i': list.indexOf(w) }}><WatchCard w={w} index={watches.indexOf(w)} /></div>)}
        </div>
        <p className="fineprint">Reference imagery. All brand names and trademarks belong to their respective owners. Prices are fictional and shown for design demonstration only.</p>
      </section>

      <section className="band" data-reveal>
        <p className="eyebrow">By appointment</p>
        <h2>See them in person</h2>
        <p className="lead center">Private viewings are held in our Geneva salon. Tell us which piece calls to you.</p>
        <div className="cta-row"><Link to="/contact" className="btn btn-solid">Request a private viewing</Link></div>
      </section>
    </>
  )
}
