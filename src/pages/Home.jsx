import { useState } from 'react'
import { Link } from 'react-router-dom'
import Hero from '../components/Hero/Hero.jsx'
import Reveal from '../components/Reveal/Reveal.jsx'
import VideoLoop from '../components/VideoLoop/VideoLoop.jsx'
import Lightbox from '../components/Lightbox/Lightbox.jsx'
import AmbientBand from '../components/AmbientBand/AmbientBand.jsx'
import CtaBand from '../components/CtaBand/CtaBand.jsx'
import Ornament from '../components/Ornament.jsx'
import Portrait from '../components/Portrait.jsx'
import { RenderingGrid, ClipCard } from '../components/Gallery/Gallery.jsx'
import { featured, renderings } from '../data/renderings.js'
import { allClips, motionFeature, turntables } from '../data/motion.js'
import { services } from '../data/services.js'
import { pipeline } from '../data/guide.js'
import { person } from '../data/portfolio.js'

const marquee = ['Hero stills', '360° turntables', 'CAD modelling', 'Catalogue sets', 'Metal & stone variants', 'Campaign scenes', 'Retouching']

const chapters = [
  { numeral: 'I', title: 'Renderings', text: `${renderings.length} stills — rings, necklaces, earrings, stones.`, to: '/renderings', image: '/assets/renderings/etoile.jpg' },
  { numeral: 'II', title: 'Motion', text: `${allClips.length} render loops, reveals and process films.`, to: '/motion', video: '/assets/motion/motion-ringbox.mp4#t=6' },
  { numeral: 'III', title: 'Services', text: 'What the studio makes, how it works, what you receive.', to: '/services', image: '/assets/renderings/sovereign.jpg' },
  { numeral: 'IV', title: 'Rendering Guide', text: 'What jewellery rendering is — pipeline, nodes, light.', to: '/rendering-guide', image: '/assets/renderings/emerald-cut.jpg' },
  { numeral: 'V', title: 'Hevin Bhagat', text: 'The artist — work, education, certifications.', to: '/hevin-bhagat', image: '/assets/renderings/open-cuff.jpg' },
  { numeral: 'VI', title: 'Contact', text: 'Begin a commission or ask a question.', to: '/contact', image: '/assets/renderings/keepsake.jpg' },
]

function Home() {
  const [still, setStill] = useState(null)
  const [clip, setClip] = useState(null)
  const previewClips = turntables.slice(0, 4)
  const clipItems = [motionFeature, ...previewClips]

  return (
    <>
      <Hero />

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...marquee, ...marquee, ...marquee].map((word, index) => (
            <span key={index}>{word}<i>◆</i></span>
          ))}
        </div>
      </div>

      {/* Introduction */}
      <section className="section">
        <div className="container home-intro">
          <Reveal>
            <p className="eyebrow">The atelier</p>
            <h2 className="display">Jewellery, seen in its <em>best light</em> — before it exists.</h2>
          </Reveal>
          <Reveal className="home-intro-copy" delay={80}>
            <p className="lede">
              The Luminary is the rendering studio of {person.name}. A sketch, a CAD file or an idea
              goes in; photoreal stills and motion come out — ready for a storefront, a campaign or a
              client who needs to say yes.
            </p>
            <p>
              Each piece is modelled to true scale, dressed in physically accurate metal and stone, and
              lit like a studio shoot. Nothing is photographed. Everything is built — which means every
              reflection is a decision.
            </p>
            <div className="btn-row">
              <Link className="btn btn-outline" to="/services">Explore the services</Link>
              <Link className="link-arrow" to="/rendering-guide">What is rendering? <span aria-hidden="true">→</span></Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Chapters — the overview of every page */}
      <section className="section section-sand section-rule">
        <div className="container">
          <Reveal className="section-head section-head-center">
            <p className="eyebrow eyebrow-center">Overview</p>
            <h2 className="display">Six rooms, <em>one studio.</em></h2>
            <p className="lede">Step into any chapter. Each opens on its own page.</p>
          </Reveal>
          <div className="chapter-grid">
            {chapters.map((chapter, index) => (
              <Reveal as={Link} to={chapter.to} className="chapter-card" key={chapter.to} delay={(index % 3) * 50}>
                <span className="chapter-card-media" aria-hidden="true">
                  {chapter.video ? (
                    <VideoLoop src={chapter.video} poster={chapter.poster} />
                  ) : (
                    <img src={chapter.image} alt="" loading="lazy" />
                  )}
                </span>
                <span className="chapter-card-numeral">{chapter.numeral}</span>
                <span className="chapter-card-body">
                  <strong>{chapter.title}</strong>
                  <span>{chapter.text}</span>
                  <em>Enter <i aria-hidden="true">→</i></em>
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Selected renderings */}
      <section className="section">
        <div className="container">
          <Reveal className="section-head section-head-split">
            <div>
              <p className="eyebrow">I · Renderings</p>
              <h2 className="display">Selected <em>stills.</em></h2>
            </div>
            <Link className="link-arrow" to="/renderings">All {renderings.length} renderings <span aria-hidden="true">→</span></Link>
          </Reveal>
          <RenderingGrid items={featured} onOpen={setStill} allowFeature={false} />
        </div>
      </section>

      {/* Motion */}
      <section className="section section-dark">
        <div className="container">
          <Reveal className="section-head section-head-split">
            <div>
              <p className="eyebrow">II · Motion</p>
              <h2 className="display">Light, <em>turning.</em></h2>
            </div>
            <Link className="link-arrow" to="/motion">All {allClips.length} films <span aria-hidden="true">→</span></Link>
          </Reveal>
          <div className="home-motion">
            <Reveal as="button" type="button" className="home-motion-feature gilt" onClick={() => setClip(0)} aria-label={`Play ${motionFeature.title}`}>
              <VideoLoop src={motionFeature.src} poster={motionFeature.poster} />
            </Reveal>
            <Reveal className="home-motion-copy" delay={80}>
              <p className="chip">{motionFeature.category}</p>
              <h3>{motionFeature.title}</h3>
              <p>{motionFeature.description}</p>
            </Reveal>
          </div>
          <div className="clip-grid">
            {previewClips.map((item, index) => (
              <ClipCard clip={item} key={item.id} delay={index * 50} onOpen={() => setClip(index + 1)} />
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section">
        <div className="container">
          <Reveal className="section-head section-head-split">
            <div>
              <p className="eyebrow">III · Services</p>
              <h2 className="display">What the studio <em>makes.</em></h2>
            </div>
            <Link className="link-arrow" to="/services">Service details <span aria-hidden="true">→</span></Link>
          </Reveal>
          <div className="service-rows">
            {services.map((service, index) => (
              <Reveal as={Link} to={`/services#${service.id}`} className="service-row" key={service.id} delay={(index % 2) * 50}>
                <span className="service-row-numeral">{service.number}</span>
                <strong>{service.title}</strong>
                <span className="service-row-text">{service.summary}</span>
                <span className="service-row-arrow" aria-hidden="true">→</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Guide teaser */}
      <section className="section section-sand section-rule">
        <div className="container home-guide">
          <Reveal>
            <p className="eyebrow">IV · Rendering guide</p>
            <h2 className="display">What <em>is</em> jewellery rendering?</h2>
            <p className="lede">
              A photograph without a camera: the piece is modelled in 3D, given real optical
              materials, lit in a virtual studio and computed ray by ray. The guide walks through the
              whole structure — pipeline, shader nodes, gemstone values and a glossary.
            </p>
            <div className="btn-row" style={{ marginTop: '2rem' }}>
              <Link className="btn btn-outline" to="/rendering-guide">Read the guide</Link>
            </div>
          </Reveal>
          <Reveal as="ol" className="mini-pipeline" delay={80}>
            {pipeline.filter((_, index) => [1, 3, 4, 6, 7].includes(index)).map((stage) => (
              <li key={stage.step}>
                <span>{stage.step}</span>
                <strong>{stage.title}</strong>
                <em>{stage.tag}</em>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* The artist */}
      <section className="section section-dark">
        <div className="container home-artist">
          <Reveal><Portrait /></Reveal>
          <Reveal delay={80}>
            <p className="eyebrow">V · The artist</p>
            <h2 className="display">{person.name.split(' ')[0]} <em>{person.name.split(' ')[1]}</em></h2>
            <p className="home-artist-role">{person.role}</p>
            <p className="lede">{person.intro}</p>
            <div className="btn-row" style={{ marginTop: '2rem' }}>
              <Link className="btn btn-gold" to="/hevin-bhagat">View the portfolio</Link>
              <Link className="btn btn-ghost" to="/contact">Get in touch</Link>
            </div>
          </Reveal>
        </div>
      </section>

      <AmbientBand />
      <CtaBand />

      <Lightbox items={featured} index={still} onClose={() => setStill(null)} onIndex={setStill} />
      <Lightbox items={clipItems} index={clip} onClose={() => setClip(null)} onIndex={setClip} />
    </>
  )
}

export default Home
