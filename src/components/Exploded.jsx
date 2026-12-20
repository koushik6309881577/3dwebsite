import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { parts } from '../data.js'

gsap.registerPlugin(ScrollTrigger)

export default function Exploded() {
  const root = useRef(null)
  const [active, setActive] = useState(null)
  const current = parts.find((p) => p.id === active)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: 'top top', end: '+=150%', pin: true, scrub: 0.7, anticipatePin: 1 },
      })
      tl.to('.xp-step-a', { opacity: 0, y: -12, duration: 0.4 }, 0.5)
        .to('.xp-whole', { opacity: 0, scale: 1.1, duration: 1, ease: 'power2.inOut' }, 0.4)
        .fromTo('.xp-exploded', { opacity: 0, scale: 0.86 }, { opacity: 1, scale: 1, duration: 1, ease: 'power2.inOut' }, 0.4)
        .fromTo('.xp-step-b', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4 }, 1.2)
        .fromTo('.xp-ui', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6 }, 1.3)
        .to({}, { duration: 0.6 })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="exploded" className="xp" ref={root}>
      <div className="xp-head">
        <p className="eyebrow">Anatomy of a Masterpiece</p>
        <h2>Seven components. One object.</h2>
        <p className="xp-steps" aria-live="polite">
          <span className="xp-step-a">01 · The complete watch</span>
          <span className="xp-step-b">02 · Exploded view, select a component</span>
        </p>
      </div>

      <div className="xp-stage">
        <picture className="xp-whole">
          <source srcSet="/assets/details/main.webp" type="image/webp" />
          <img src="/assets/details/main.jpg" alt="The complete golden watch" />
        </picture>
        <div className="xp-exploded">
          <picture>
            <source srcSet="/assets/details/exploded.webp" type="image/webp" />
            <img src="/assets/details/exploded.jpg" alt="Exploded view: bracelet, bezel, glass, dial, movement, case, crown" />
          </picture>
          <div
            className={`xp-spot ${current ? 'on' : ''}`}
            style={current ? { '--x': `${current.x}%`, '--y': `${current.y}%`, '--rx': `${current.rx}%`, '--ry': `${current.ry}%` } : undefined}
            aria-hidden="true"
          />
          {parts.map((p) => (
            <button
              key={p.id}
              className={`xp-dot ${active === p.id ? 'is-active' : ''}`}
              style={{ left: `${p.x}%`, top: `${p.y - 38}%` }}
              onMouseEnter={() => setActive(p.id)}
              onFocus={() => setActive(p.id)}
              onClick={() => setActive(p.id)}
              aria-label={p.name}
            >{p.n}</button>
          ))}
        </div>
      </div>

      <ul className="xp-ui" onMouseLeave={() => setActive(null)}>
        {parts.map((p) => (
          <li key={p.id}>
            <button
              className={active === p.id ? 'is-active' : ''}
              onMouseEnter={() => setActive(p.id)}
              onFocus={() => setActive(p.id)}
              onClick={() => setActive(active === p.id ? null : p.id)}
            >
              <b>{p.n}</b>
              <span>{p.name}</span>
              <small>{p.text}</small>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
