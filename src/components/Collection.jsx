import { Link } from 'react-router-dom'
import WatchCard from './WatchCard.jsx'
import { watches } from '../data.js'

export default function Collection() {
  return (
    <section id="collections" className="collection">
      <div className="section-head" data-reveal>
        <p className="eyebrow">The Collection</p>
        <h2>Six icons of horology</h2>
        <p className="lead">Gold, steel and rose gold: six distinct characters, each presented in its own light.</p>
      </div>
      <div className="grid">
        {watches.map((w, i) => <div key={w.slug} data-reveal><WatchCard w={w} index={i} /></div>)}
      </div>
      <div className="cta-row"><Link to="/collections" className="btn">Explore the full collection</Link></div>
      <p className="fineprint">
        Reference imagery. All brand names and trademarks belong to their respective owners. Prices are fictional and shown for design demonstration only.
      </p>
    </section>
  )
}
