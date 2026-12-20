import { useState } from 'react'
import { detailTabs } from '../data.js'

export default function Details() {
  const [i, setI] = useState(0)
  const t = detailTabs[i]
  return (
    <section id="details" className="details">
      <div className="section-head" data-reveal>
        <p className="eyebrow">In Detail</p>
        <h2>Look closer</h2>
      </div>
      <div className="details-body">
        <div className="details-view" data-reveal>
          {detailTabs.map((d, n) => (
            <picture key={d.id} className={n === i ? 'is-on' : ''}>
              <source srcSet={`${d.img}.webp`} type="image/webp" />
              <img src={`${d.img}.jpg`} alt={d.title} loading="lazy" />
            </picture>
          ))}
        </div>
        <div className="details-text" data-reveal>
          <ul className="tabs" role="tablist">
            {detailTabs.map((d, n) => (
              <li key={d.id}>
                <button role="tab" aria-selected={n === i} className={n === i ? 'is-on' : ''} onClick={() => setI(n)}>{d.label}</button>
              </li>
            ))}
          </ul>
          <div className="details-copy" key={t.id}>
            <h3>{t.title}</h3>
            <p>{t.text}</p>
            <dl>
              <div><dt>Material</dt><dd>{t.mat}</dd></div>
              <div><dt>Craft</dt><dd>{t.craft}</dd></div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
