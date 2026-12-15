import { Link } from 'react-router-dom'
import VideoLoop from '../VideoLoop/VideoLoop.jsx'
import Reveal from '../Reveal/Reveal.jsx'
import Ornament from '../Ornament.jsx'
import { ambient } from '../../data/motion.js'
import { profile } from '../../data/profile.js'

function CtaBand({
  title = <>Let&rsquo;s render your <em>collection.</em></>,
  lede = 'Send a CAD file, a sketch or simply an idea. You will have a first look within days.',
}) {
  return (
    <section className="cta-band section section-dark">
      <div className="cta-band-media" aria-hidden="true">
        <VideoLoop src={ambient.goldParticles.src} poster={ambient.goldParticles.poster} />
      </div>
      <Reveal className="container">
        <Ornament />
        <h2 className="display" style={{ marginTop: '1.6rem' }}>{title}</h2>
        <p className="lede">{lede}</p>
        <div className="btn-row">
          <Link className="btn btn-gold" to="/contact">Start a project</Link>
          <a className="btn btn-ghost" href={`mailto:${profile.email}`}>{profile.email}</a>
        </div>
      </Reveal>
    </section>
  )
}

export default CtaBand
