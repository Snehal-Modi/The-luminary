import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero/PageHero.jsx'
import CtaBand from '../components/CtaBand/CtaBand.jsx'
import Reveal from '../components/Reveal/Reveal.jsx'
import VideoLoop from '../components/VideoLoop/VideoLoop.jsx'
import Ornament from '../components/Ornament.jsx'
import { engagements, faqs, needs, process, services } from '../data/services.js'

function Services() {
  return (
    <>
      <PageHero
        crumb="Services"
        eyebrow="III · The services"
        title={<>Rendered to <em>a royal standard.</em></>}
        lede="Six services, one discipline: make the jewel look exactly as beautiful as it is — in stills, in motion, across a whole collection."
        image="/assets/renderings/sovereign.jpg"
        position="50% 40%"
      >
        <nav className="page-hero-meta" aria-label="Jump to a service">
          {services.map((service) => (
            <a className="chip" href={`#${service.id}`} key={service.id}>{service.number} · {service.title}</a>
          ))}
        </nav>
      </PageHero>

      {/* Service details */}
      <section className="section">
        <div className="container">
          {services.map((service, index) => (
            <article className={`service-detail${index % 2 ? ' service-detail-flip' : ''}`} id={service.id} key={service.id}>
              <Reveal className="service-detail-media gilt">
                {service.video ? (
                  <VideoLoop src={service.video} poster={service.poster} />
                ) : (
                  <img src={service.image} alt="" loading="lazy" />
                )}
                <span className="service-detail-numeral gold-text" aria-hidden="true">{service.number}</span>
              </Reveal>
              <Reveal className="service-detail-copy" delay={60}>
                <p className="eyebrow">Service {service.number}</p>
                <h2 className="display display-sm">{service.title}</h2>
                <p className="lede">{service.summary}</p>
                <h3>What is included</h3>
                <ul className="tick-list">
                  {service.includes.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <dl className="spec-list">
                  <div>
                    <dt>You receive</dt>
                    <dd>{service.deliverables.join(' · ')}</dd>
                  </div>
                  <div>
                    <dt>Ideal for</dt>
                    <dd>{service.idealFor}</dd>
                  </div>
                  <div>
                    <dt>Timing</dt>
                    <dd>{service.turnaround}</dd>
                  </div>
                </dl>
                <Link className="link-arrow" to={`/contact?service=${service.id}`}>Enquire about this <span aria-hidden="true">→</span></Link>
              </Reveal>
            </article>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="section section-dark">
        <div className="container">
          <Reveal className="section-head section-head-center">
            <p className="eyebrow eyebrow-center">How it works</p>
            <h2 className="display">From brief to <em>brilliance.</em></h2>
            <p className="lede">Five stages. You approve the look before the long renders begin, so there are no surprises at the end.</p>
          </Reveal>
          <ol className="process-line">
            {process.map((stage, index) => (
              <Reveal as="li" key={stage.step} delay={index * 40}>
                <span className="process-line-step">{stage.step}</span>
                <h3>{stage.title}</h3>
                <p>{stage.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* What I need */}
      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow">To begin</p>
            <h2 className="display">What the studio <em>needs from you.</em></h2>
          </Reveal>
          <div className="card-grid card-grid-4">
            {needs.map((need, index) => (
              <Reveal className="royal-card" key={need.title} delay={index * 50}>
                <span className="royal-card-numeral">{String(index + 1).padStart(2, '0')}</span>
                <h3>{need.title}</h3>
                <p>{need.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Ways to work */}
      <section className="section section-sand section-rule">
        <div className="container">
          <Reveal className="section-head section-head-center">
            <p className="eyebrow eyebrow-center">Ways to work together</p>
            <h2 className="display">Three <em>commissions.</em></h2>
            <p className="lede">Every project is quoted individually after the brief — by the piece and by the scope.</p>
          </Reveal>
          <div className="card-grid card-grid-3">
            {engagements.map((plan, index) => (
              <Reveal className={`plan-card${plan.featured ? ' plan-card-featured' : ''}`} key={plan.name} delay={index * 60}>
                {plan.featured && <span className="plan-card-flag">Most requested</span>}
                <Ornament />
                <h3>{plan.name}</h3>
                <p className="plan-card-note">{plan.note}</p>
                <ul className="tick-list">
                  {plan.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
                <p className="plan-card-price">Quoted on request</p>
                <Link className={`btn ${plan.featured ? 'btn-gold' : 'btn-outline'}`} to="/contact">Request a quote</Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container faq">
          <Reveal>
            <p className="eyebrow">Questions</p>
            <h2 className="display">Asked <em>often.</em></h2>
            <p className="lede">Something else? <Link to="/contact" style={{ borderBottom: '1px solid var(--color-line-gold)' }}>Write to the studio.</Link></p>
          </Reveal>
          <div className="faq-list">
            {faqs.map((item, index) => (
              <Reveal as="details" key={item.q} delay={(index % 3) * 40} name="faq">
                <summary>{item.q}<span aria-hidden="true" /></summary>
                <p>{item.a}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}

export default Services
