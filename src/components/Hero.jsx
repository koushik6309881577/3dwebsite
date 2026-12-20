import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function Hero() {
  const root = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.from('.hero-ghost', { opacity: 0, scale: 1.08, duration: 2.2 }, 0)
        .from('.hero-glow', { opacity: 0, duration: 2 }, 0.1)
        .from('.hero-watch', { opacity: 0, y: 60, scale: 0.94, duration: 1.8 }, 0.3)
        .from('.hero-reflect', { opacity: 0, duration: 1.6 }, 1.0)
        .from('.hero-kicker, .hero-tag span', { opacity: 0, y: 24, duration: 1.1, stagger: 0.14 }, 1.0)
        .from('.hero-scroll', { opacity: 0, duration: 1 }, 1.8)
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="home" className="hero" ref={root}>
      <div className="hero-ghost" aria-hidden="true" data-parallax="-0.12">AURELION</div>
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-stage" data-parallax="0.06">
        <picture>
          <source srcSet="/assets/hero/hero-watch.webp" type="image/webp" />
          <img className="hero-watch" src="/assets/hero/hero-watch.jpg" alt="Golden AURELION watch with champagne dial and fluted bezel" width="1120" height="1152" fetchpriority="high" />
        </picture>
        <img className="hero-reflect" src="/assets/hero/hero-watch.jpg" alt="" aria-hidden="true" />
      </div>
      <div className="hero-copy">
        <p className="hero-kicker">Maison de Haute Horlogerie</p>
        <h1 className="hero-tag">
          <span>Timeless Craft.</span> <span>Infinite Prestige.</span>
        </h1>
      </div>
      <div className="hero-scroll" aria-hidden="true">
        <span>Scroll</span>
        <i />
      </div>
    </section>
  )
}
