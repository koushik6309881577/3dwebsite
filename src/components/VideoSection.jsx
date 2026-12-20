import { useRef, useState } from 'react'
import CropVideo from './CropVideo.jsx'

export default function VideoSection() {
  const video = useRef(null)
  const [muted, setMuted] = useState(true)

  const toggleSound = () => {
    video.current.muted = !video.current.muted
    setMuted(video.current.muted)
  }

  return (
    <section id="film" className="film">
      <div className="film-head" data-reveal>
        <p className="eyebrow">The Film</p>
        <h2>ENGINEERED TO PERFECTION</h2>
        <p className="lead">
          Every component is conceived, machined and finished to tolerances measured in microns.
          From the sapphire glass to the last bracelet link, precision is the only measure.
        </p>
      </div>
      <div className="film-frame" data-reveal>
        <CropVideo videoRef={video} />
        <span className="film-edge" aria-hidden="true" />
        <button className="film-sound" onClick={toggleSound} aria-pressed={!muted}>
          {muted ? 'Sound off' : 'Sound on'}
        </button>
      </div>
    </section>
  )
}
