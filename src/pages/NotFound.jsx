import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero/PageHero.jsx'

function NotFound() {
  return (
    <PageHero
      crumb="Not found"
      eyebrow="404"
      title={<>This room is <em>empty.</em></>}
      lede="The page you were looking for is not part of the atelier."
    >
      <div className="btn-row" style={{ marginTop: '2rem' }}>
        <Link className="btn btn-gold" to="/">Return home</Link>
        <Link className="btn btn-ghost" to="/renderings">View the renderings</Link>
      </div>
    </PageHero>
  )
}

export default NotFound
