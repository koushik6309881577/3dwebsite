export default function Logo({ size = 'md' }) {
  return (
    <span className={`logo logo-${size}`} aria-label="Aurelion">
      <svg viewBox="0 0 48 48" aria-hidden="true" className="logo-mark">
        <circle cx="24" cy="24" r="21" fill="none" stroke="currentColor" strokeWidth="1" />
        <circle cx="24" cy="24" r="17" fill="none" stroke="currentColor" strokeWidth=".5" opacity=".6" />
        <path d="M24 9 L34 37 M24 9 L14 37 M17.5 28 H30.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
      </svg>
      <span className="logo-word">AURELION</span>
    </span>
  )
}
