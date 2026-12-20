import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Logo from './Logo.jsx'
import { navLinks } from '../data.js'

export default function Nav() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setOpen(false) }, [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <header className={`nav ${solid ? 'is-solid' : ''} ${open ? 'is-open' : ''}`}>
      <Link to="/" className="nav-logo"><Logo /></Link>
      <nav className="nav-links" aria-label="Primary">
        {navLinks.map((l) => <NavLink key={l.to} to={l.to} end={l.to === '/'}>{l.label}</NavLink>)}
      </nav>
      <button className="nav-burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
        <span /><span />
      </button>
      <div className="nav-sheet" aria-hidden={!open}>
        {navLinks.map((l, i) => (
          <NavLink key={l.to} to={l.to} end={l.to === '/'} style={{ '--i': i }} tabIndex={open ? 0 : -1}>{l.label}</NavLink>
        ))}
        <p className="nav-sheet-tag">TIMELESS CRAFT. INFINITE PRESTIGE.</p>
      </div>
    </header>
  )
}
