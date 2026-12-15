import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { navLinks, profile } from '../../data/profile.js'

function Navigation() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the menu whenever the route changes.
  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    document.body.classList.toggle('is-locked', open)
    const onKey = (event) => event.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.classList.remove('is-locked')
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const primary = navLinks.filter((link) => link.to !== '/contact')

  return (
    <>
      <header className={`site-header${solid || open ? ' site-header-solid' : ''}`}>
        <Link className="wordmark" to="/" aria-label="The Luminary — home">
          <span className="wordmark-mark" aria-hidden="true">L</span>
          <span>The Luminary</span>
        </Link>

        <nav className="primary-nav" aria-label="Primary">
          {primary.map((link) => (
            <NavLink to={link.to} key={link.to}>{link.label}</NavLink>
          ))}
        </nav>

        <Link className="nav-cta" to="/contact">Start a project</Link>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="nav-panel"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          <span /><span /><span />
        </button>
      </header>

      <div id="nav-panel" className={`nav-panel${open ? ' nav-panel-open' : ''}`} aria-hidden={!open}>
        <nav aria-label="Menu">
          {[{ label: 'Home', to: '/' }, ...navLinks].map((link, index) => (
            <NavLink to={link.to} key={link.to} end tabIndex={open ? 0 : -1}>
              <small>{String(index + 1).padStart(2, '0')}</small>
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="nav-panel-foot">
          <a href={`mailto:${profile.email}`} tabIndex={open ? 0 : -1}>{profile.email}</a>
          {profile.location}
        </div>
      </div>
    </>
  )
}

export default Navigation
