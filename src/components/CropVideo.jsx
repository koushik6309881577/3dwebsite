import { useEffect, useRef } from 'react'

/* Frames the footage so the bottom edge (where the generator's corner mark sits) falls outside the visible area. */
export default function CropVideo({ className = '', poster = '/assets/brand/boutique.jpg', videoRef }) {
  const local = useRef(null)
  const ref = videoRef || local

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { e.isIntersecting ? el.play().catch(() => {}) : el.pause() }, { threshold: 0.2 })
    io.observe(el)
    return () => io.disconnect()
  }, [ref])

  return (
    <div className={`cropvideo ${className}`}>
      <video ref={ref} src="/assets/video/aurelion-exploded.mp4" poster={poster} muted loop playsInline preload="metadata" />
    </div>
  )
}
