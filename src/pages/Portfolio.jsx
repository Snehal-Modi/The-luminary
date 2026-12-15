import { useState } from 'react'
import { Link } from 'react-router-dom'
import CtaBand from '../components/CtaBand/CtaBand.jsx'
import Reveal from '../components/Reveal/Reveal.jsx'
import Lightbox from '../components/Lightbox/Lightbox.jsx'
import Portrait from '../components/Portrait.jsx'
import Ornament from '../components/Ornament.jsx'
import { RenderingGrid, ClipCard } from '../components/Gallery/Gallery.jsx'
import { renderings } from '../data/renderings.js'
import { turntables } from '../data/motion.js'
import { profile, stats } from '../data/profile.js'
import {
  certifications, education, experience, offerings, person, selectedWork, skills,
} from '../data/portfolio.js'

const work = selectedWork.map((id) => renderings.find((item) => item.id === id)).filter(Boolean)
const reel = turntables.slice(0, 4)

function Timeline({ items }) {
  return (
    <ol className="timeline">
      {items.map((item, index) => (
        <Reveal as="li" key={`${item.title}-${index}`} delay={index * 40} className={item.sample ? 'is-sample' : ''}>
          <span className="timeline-period">{item.period}</span>
          <div>
            <h4>{item.title}</h4>
            <p className="timeline-place">{item.place}</p>
            <p>{item.text}</p>
          </div>
        </Reveal>
      ))}
    </ol>
  )
}

function Portfolio() {
  const [still, setStill] = useState(null)
  const [clip, setClip] = useState(null)
  const [first, ...rest] = person.name.split(' ')

  return (
    <>
      {/* Hero */}
      <header className="portfolio-hero on-dark">
        <div className="container portfolio-hero-grid">
          <div>
            <p className="page-hero-crumb"><Link to="/">Home</Link> <span aria-hidden="true">◆</span> Portfolio</p>
            <p className="eyebrow">V · The artist</p>
            <h1>{first} <em className="gold-text">{rest.join(' ')}</em></h1>
            <p className="portfolio-role">{person.role}</p>
            <p className="lede">{person.intro}</p>
            <div className="btn-row" style={{ marginTop: '2rem' }}>
              <Link className="btn btn-gold" to="/contact">Work with {first}</Link>
              <a className="btn btn-ghost" href="#work">See the work</a>
            </div>
          </div>
          <Portrait />
        </div>
        <div className="container">
          <dl className="portfolio-facts">
            {person.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      {/* About */}
      <section className="section" id="about">
        <div className="container split">
          <Reveal>
            <p className="eyebrow">About</p>
            <h2 className="display">Between the bench <em>and the camera.</em></h2>
          </Reveal>
          <Reveal className="prose" delay={60}>
            {person.bio.map((paragraph, index) => (
              <p className={index === 0 ? 'lede' : ''} key={paragraph}>{paragraph}</p>
            ))}
            <dl className="stat-row">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dd className="gold-text">{stat.value}</dd>
                  <dt>{stat.label}</dt>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Services he offers */}
      <section className="section section-sand section-rule" id="services">
        <div className="container">
          <Reveal className="section-head section-head-split">
            <div>
              <p className="eyebrow">Services</p>
              <h2 className="display">What {first} <em>does.</em></h2>
            </div>
            <Link className="link-arrow" to="/services">Full service details <span aria-hidden="true">→</span></Link>
          </Reveal>
          <div className="card-grid card-grid-3">
            {offerings.map((offer, index) => (
              <Reveal className="royal-card" key={offer.title} delay={(index % 3) * 50}>
                <span className="royal-card-numeral">{String(index + 1).padStart(2, '0')}</span>
                <h3>{offer.title}</h3>
                <p>{offer.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Work */}
      <section className="section" id="work">
        <div className="container">
          <Reveal className="section-head section-head-split">
            <div>
              <p className="eyebrow">Selected work</p>
              <h2 className="display">Stills &amp; <em>motion.</em></h2>
            </div>
            <Link className="link-arrow" to="/renderings">Entire gallery <span aria-hidden="true">→</span></Link>
          </Reveal>
          <RenderingGrid items={work} onOpen={setStill} columns={4} allowFeature={false} />
          <div className="clip-grid" style={{ marginTop: 'clamp(1.5rem, 3vw, 2.5rem)' }}>
            {reel.map((item, index) => (
              <ClipCard clip={item} key={item.id} ratio="4 / 3" delay={index * 50} onOpen={() => setClip(index)} />
            ))}
          </div>
        </div>
      </section>

      {/* Experience · Education · Certifications */}
      <section className="section section-dark" id="resume">
        <div className="container">
          <Reveal className="section-head section-head-center">
            <Ornament />
            <h2 className="display" style={{ marginTop: '1.4rem' }}>Curriculum <em>vitae.</em></h2>
          </Reveal>

          <div className="resume-grid">
            <div>
              <h3 className="resume-title"><span>01</span>Work experience</h3>
              <Timeline items={experience} />
            </div>
            <div>
              <h3 className="resume-title"><span>02</span>Education</h3>
              <Timeline items={education} />

              <h3 className="resume-title" style={{ marginTop: '3rem' }}><span>03</span>Certifications</h3>
              <ul className="cert-list">
                {certifications.map((cert, index) => (
                  <Reveal as="li" key={`${cert.title}-${index}`} delay={index * 40} className={cert.sample ? 'is-sample' : ''}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.2">
                      <circle cx="12" cy="9" r="6" /><path d="M8.5 14 7 22l5-3 5 3-1.5-8" />
                    </svg>
                    <div>
                      <strong>{cert.title}</strong>
                      <span>{cert.issuer} · {cert.year}</span>
                    </div>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="section" id="skills">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow">Skills &amp; tools</p>
            <h2 className="display">The <em>toolkit.</em></h2>
          </Reveal>
          <div className="skills-grid">
            {skills.map((group, index) => (
              <Reveal key={group.group} delay={(index % 2) * 50}>
                <h3>{group.group}</h3>
                <p className="chip-row">{group.items.map((item) => <span className="chip" key={item}>{item}</span>)}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={<>Commission <em>{person.name}.</em></>}
        lede={`Stills, motion or a whole collection — write to ${profile.email} or use the enquiry form.`}
      />

      <Lightbox items={work} index={still} onClose={() => setStill(null)} onIndex={setStill} />
      <Lightbox items={reel} index={clip} onClose={() => setClip(null)} onIndex={setClip} />
    </>
  )
}

export default Portfolio
