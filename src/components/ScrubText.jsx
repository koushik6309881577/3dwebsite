import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

/* Words light up one by one as the reader scrolls. */
export default function ScrubText({ children, className = '' }) {
  const ref = useRef(null)
  const words = String(children).split(' ')
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(ref.current.querySelectorAll('span'), { opacity: 0.12 }, {
        opacity: 1, ease: 'none', stagger: 0.12,
        scrollTrigger: { trigger: ref.current, start: 'top 78%', end: 'bottom 42%', scrub: true },
      })
    }, ref)
    return () => ctx.revert()
  }, [])
  return <p ref={ref} className={`scrub ${className}`}>{words.map((w, i) => <span key={i}>{w} </span>)}</p>
}
