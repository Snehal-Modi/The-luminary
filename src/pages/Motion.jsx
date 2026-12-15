import { useState } from 'react'
import PageHero from '../components/PageHero/PageHero.jsx'
import Lightbox from '../components/Lightbox/Lightbox.jsx'
import CtaBand from '../components/CtaBand/CtaBand.jsx'
import AmbientBand from '../components/AmbientBand/AmbientBand.jsx'
import Reveal from '../components/Reveal/Reveal.jsx'
import VideoLoop from '../components/VideoLoop/VideoLoop.jsx'
import { ClipCard } from '../components/Gallery/Gallery.jsx'
import { allClips, ambient, motionFeature, processClips, stoneClips, turntables } from '../data/motion.js'

const formats = [
  { title: '360° turntable', text: 'A seamless loop of the piece rotating once — the workhorse of every product page.' },
  { title: 'Reveal', text: 'The box opens, the light arrives. Built for launches and proposals.' },
  { title: 'Macro pass', text: 'A slow camera glide millimetres from the metal, focus rolling across the stones.' },
  { title: 'Variant morph', text: 'Yellow gold melts to rose, diamond to sapphire — every option in one clip.' },
]

function Motion() {
  const [open, setOpen] = useState(null)
  const indexOf = (clip) => allClips.findIndex((item) => item.id === clip.id)

  return (
    <>
      <PageHero
        crumb="Motion"
        eyebrow="II · The films"
        title={<>Light, <em>turning.</em></>}
        lede="A still shows a jewel. Motion shows how it behaves — the flash that crosses a table as it turns, the fire that wakes up when the box opens."
        video={ambient.goldWave.src}
        poster={ambient.goldWave.poster}
      >
        <div className="page-hero-meta">
          <span className="chip">{allClips.length} films</span>
          <span className="chip">1080p · 4K</span>
          <span className="chip">Loop-ready</span>
        </div>
      </PageHero>

      {/* Feature */}
      <section className="section section-dark">
        <div className="container">
          <div className="home-motion">
            <Reveal as="button" type="button" className="home-motion-feature gilt" onClick={() => setOpen(indexOf(motionFeature))} aria-label={`Play ${motionFeature.title}`}>
              <VideoLoop src={motionFeature.src} poster={motionFeature.poster} />
              <span className="live-badge"><i aria-hidden="true" />Render loop</span>
            </Reveal>
            <Reveal className="home-motion-copy" delay={80}>
              <p className="chip">{motionFeature.category}</p>
              <h3>{motionFeature.title}</h3>
              <p>{motionFeature.description}</p>
            </Reveal>
          </div>

          <Reveal className="section-head" style={{ marginTop: 'clamp(3rem, 6vw, 5rem)' }}>
            <p className="eyebrow">Turntables &amp; reveals</p>
            <h2 className="display display-sm">The piece, <em>in the round.</em></h2>
          </Reveal>
          <div className="clip-grid">
            {turntables.map((clip, index) => (
              <ClipCard clip={clip} key={clip.id} delay={(index % 4) * 50} onOpen={() => setOpen(indexOf(clip))} />
            ))}
          </div>
        </div>
      </section>

      {/* Formats */}
      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow">Formats</p>
            <h2 className="display">Four ways to <em>move.</em></h2>
          </Reveal>
          <div className="card-grid card-grid-4">
            {formats.map((format, index) => (
              <Reveal className="royal-card" key={format.title} delay={index * 50}>
                <span className="royal-card-numeral">{['I', 'II', 'III', 'IV'][index]}</span>
                <h3>{format.title}</h3>
                <p>{format.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stones */}
      <section className="section section-dark">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow">Stones &amp; light</p>
            <h2 className="display display-sm">Colour, <em>refracted.</em></h2>
            <p className="lede">Gemstones only come alive in motion — each facet switches on and off as the angle changes.</p>
          </Reveal>
          <div className="clip-grid clip-grid-5">
            {stoneClips.map((clip, index) => (
              <ClipCard clip={clip} key={clip.id} ratio="3 / 4" delay={(index % 5) * 40} onOpen={() => setOpen(indexOf(clip))} />
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow">Process</p>
            <h2 className="display">The craft, <em>mirrored.</em></h2>
          </Reveal>
          <div className="process-films">
            {processClips.map((clip, index) => (
              <Reveal className="process-film" key={clip.id} delay={index * 60}>
                <button type="button" className="process-film-media gilt" onClick={() => setOpen(indexOf(clip))} aria-label={`Play ${clip.title}`}>
                  <VideoLoop src={clip.src} poster={clip.poster} />
                </button>
                <p className="chip">{clip.category}</p>
                <h3>{clip.title}</h3>
                <p>{clip.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <AmbientBand clip={ambient.liquidGold} eyebrow="Material study">
        Gold is not a colour. It is <em>a way of reflecting</em> everything around it.
      </AmbientBand>
      <CtaBand title={<>Put your piece <em>in motion.</em></>} lede="A turntable, a reveal, a full launch film — rendered from the same scene as your stills." />

      <Lightbox items={allClips} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </>
  )
}

export default Motion
