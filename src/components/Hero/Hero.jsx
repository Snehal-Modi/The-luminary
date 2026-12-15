import { Link } from 'react-router-dom'
import HeroArtwork from './HeroArtwork.jsx'
import { profile, stats } from '../../data/profile.js'

function Hero() {
  return (
    <section className="hero on-dark" aria-labelledby="hero-title">
      <HeroArtwork />
      <div className="hero-frame" aria-hidden="true" />

      <div className="hero-content">
        <p className="eyebrow">Jewellery rendering atelier</p>
        <h1 id="hero-title">
          <small className="gold-text">The</small>
          <em className="gold-text">Luminary</em>
        </h1>
        <p className="hero-introduction">
          Photoreal stills and motion for fine jewellery — every facet, every reflection, composed
          in light before the piece is ever made.
        </p>
        <div className="btn-row">
          <Link className="btn btn-gold" to="/renderings">View the renderings</Link>
          <Link className="btn btn-ghost" to="/contact">Start a project</Link>
        </div>
      </div>

      <div className="hero-foot">
        <dl className="hero-stats">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt>{stat.label}</dt>
              <dd>{stat.value}</dd>
            </div>
          ))}
        </dl>
        <p className="hero-credit">Rendering &amp; design by <strong>{profile.author}</strong></p>
      </div>
    </section>
  )
}

export default Hero
