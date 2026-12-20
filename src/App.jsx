import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { lenisRef } from './lenis.js'
import Nav from './components/Nav.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Collections from './pages/Collections.jsx'
import WatchPage from './pages/WatchPage.jsx'
import Story from './pages/Story.jsx'
import Craftsmanship from './pages/Craftsmanship.jsx'
import Contact from './pages/Contact.jsx'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const { pathname } = useLocation()

  // smooth scrolling, created once
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const l = new Lenis({ duration: 1.2, smoothWheel: true })
    lenisRef.current = l
    l.on('scroll', ScrollTrigger.update)
    const tick = (t) => l.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => { gsap.ticker.remove(tick); l.destroy(); lenisRef.current = null }
  }, [])

  // on every page: reset scroll, then set up reveals + parallax
  useEffect(() => {
    window.scrollTo(0, 0)
    lenisRef.current?.scrollTo(0, { immediate: true, force: true })
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      if (reduce) return
      gsap.utils.toArray('[data-reveal]').forEach((el) => {
        gsap.fromTo(el, { y: 44, opacity: 0 }, {
          y: 0, opacity: 1, duration: 1.2, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        })
      })
      gsap.utils.toArray('[data-parallax]').forEach((el) => {
        const k = parseFloat(el.dataset.parallax)
        gsap.to(el, {
          yPercent: k * 100, ease: 'none',
          scrollTrigger: { trigger: el.closest('section') || el, start: 'top bottom', end: 'bottom top', scrub: true },
        })
      })
    })
    const t = setTimeout(() => ScrollTrigger.refresh(), 400)
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    return () => { clearTimeout(t); window.removeEventListener('load', refresh); ctx.revert() }
  }, [pathname])

  return (
    <>
      <Nav />
      <main key={pathname} className="page">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/collections" element={<Collections />} />
          <Route path="/watch/:slug" element={<WatchPage />} />
          <Route path="/story" element={<Story />} />
          <Route path="/craftsmanship" element={<Craftsmanship />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Collections />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
