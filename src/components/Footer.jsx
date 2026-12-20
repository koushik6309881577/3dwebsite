import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'
import { watches } from '../data.js'

const Icon = ({ d, label }) => (
  <a href="https://example.com" target="_blank" rel="noreferrer" aria-label={label} className="social">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
  </a>
)

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <Logo size="lg" />
          <p>TIMELESS CRAFT. INFINITE PRESTIGE.</p>
        </div>
        <div>
          <h4>Collection</h4>
          <ul>
            {watches.map((w) => (
              <li key={w.slug}><Link to={`/watch/${w.slug}`}>{w.brand} {w.model}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Maison</h4>
          <ul className="footer-pages">
            <li><Link to="/story">Our Story</Link></li>
            <li><Link to="/craftsmanship">Craftsmanship</Link></li>
            <li><Link to="/collections">Collections</Link></li>
            <li><Link to="/contact">Private Appointment</Link></li>
          </ul>
          <h4 style={{ marginTop: 28 }}>Contact</h4>
          <address>
            Aurelion Maison<br />
            12 Rue du Rhône, 1204 Geneva<br />
            Switzerland<br /><br />
            <a href="mailto:concierge@aurelion.example">concierge@aurelion.example</a><br />
            +41 22 000 0000
          </address>
        </div>
        <div>
          <h4>Follow</h4>
          <div className="socials">
            <Icon label="Instagram" d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm5.5-1.5h.01" />
            <Icon label="Facebook" d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8a1 1 0 0 1 1-1z" />
            <Icon label="X" d="M4 4l16 16M20 4L4 20" />
            <Icon label="YouTube" d="M3 8a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3zm7 1.5v5l4.5-2.5z" />
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Aurelion. A fictional maison, created for design demonstration.</span>
        <span>All rights reserved.</span>
      </div>
    </footer>
  )
}
