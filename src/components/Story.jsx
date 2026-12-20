import { Link } from 'react-router-dom'

export default function Story() {
  return (
    <section id="story" className="story">
      <div className="story-bg" aria-hidden="true">
        <picture>
          <source srcSet="/assets/brand/boutique.webp" type="image/webp" />
          <img src="/assets/brand/boutique.jpg" alt="" data-parallax="0.12" loading="lazy" />
        </picture>
      </div>
      <div className="story-copy">
        <p className="eyebrow" data-reveal>Our Story</p>
        <h2 data-reveal>BEYOND THE MEASURE OF TIME</h2>
        <p className="lead" data-reveal>
          A watch is the rare object that is both machine and heirloom. At Aurelion, every
          calibre is assembled by a single watchmaker, every surface finished by hand, every
          detail argued over until it disappears into perfection.
        </p>
        <div className="story-stats" data-reveal>
          <div><b>1,000+</b><span>hours of craft<br />per calibre</span></div>
          <div><b>0.01 mm</b><span>component<br />tolerance</span></div>
          <div><b>One</b><span>watchmaker,<br />one watch</span></div>
        </div>
        <div className="cta-row left" data-reveal><Link to="/story" className="btn">Read our story</Link></div>
      </div>
    </section>
  )
}
