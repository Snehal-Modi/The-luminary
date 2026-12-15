import { ambient } from '../../data/motion.js'
import VideoLoop from '../VideoLoop/VideoLoop.jsx'
import Reveal from '../Reveal/Reveal.jsx'
import Ornament from '../Ornament.jsx'
import './AmbientBand.css'

function AmbientBand({
  clip = ambient.lightleaks,
  eyebrow = 'The point of view',
  children = <>We don&rsquo;t photograph jewellery. We <em>build the light</em> it was always meant to be seen in.</>,
}) {
  return (
    <section className="ambient-band on-dark" aria-label="Studio statement">
      <div className="ambient-band-media">
        <VideoLoop src={clip.src} poster={clip.poster} />
      </div>
      <div className="ambient-band-veil" aria-hidden="true" />
      <Reveal className="ambient-band-content">
        <p className="eyebrow eyebrow-center">{eyebrow}</p>
        <blockquote>{children}</blockquote>
        <Ornament />
      </Reveal>
    </section>
  )
}

export default AmbientBand
