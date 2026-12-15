import { Link } from 'react-router-dom'
import { navLinks, profile } from '../../data/profile.js'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer-top">
          <div className="site-footer-brand">
            <Link className="wordmark" to="/" aria-label="The Luminary — home">
              <span className="wordmark-mark" aria-hidden="true">L</span>
              <span>The Luminary</span>
            </Link>
            <p>Jewellery, rendered in light — stills, motion and whole collections before the first piece is cast.</p>
          </div>

          <div>
            <h3>Explore</h3>
            <nav className="site-footer-nav" aria-label="Footer — work">
              {navLinks.slice(0, 3).map((link) => (
                <Link to={link.to} key={link.to}>{link.label}</Link>
              ))}
            </nav>
          </div>

          <div>
            <h3>Studio</h3>
            <nav className="site-footer-nav" aria-label="Footer — studio">
              {navLinks.slice(3).map((link) => (
                <Link to={link.to} key={link.to}>{link.label}</Link>
              ))}
            </nav>
          </div>

          <div className="site-footer-contact">
            <h3>Enquiries</h3>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <p>{profile.location}</p>
            <p>{profile.hours}</p>
          </div>
        </div>

        <div className="site-footer-base">
          <p>© {profile.year} The Luminary</p>
          <p className="footer-credit">Rendering &amp; design by <strong>{profile.author}</strong></p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
