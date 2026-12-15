import { Link } from 'react-router-dom'
import VideoLoop from '../VideoLoop/VideoLoop.jsx'

// Dark banner that opens every inner page.
function PageHero({ crumb, eyebrow, title, lede, image, video, poster, position = 'center', children }) {
  return (
    <header className="page-hero on-dark">
      {(image || video) && (
        <div className="page-hero-media" aria-hidden="true">
          {video ? (
            <VideoLoop src={video} poster={poster} style={{ objectPosition: position }} />
          ) : (
            <img src={image} alt="" style={{ objectPosition: position }} />
          )}
        </div>
      )}
      <div className="container">
        <p className="page-hero-crumb">
          <Link to="/">Home</Link> <span aria-hidden="true">◆</span> {crumb}
        </p>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {lede && <p className="lede">{lede}</p>}
        {children}
      </div>
    </header>
  )
}

export default PageHero
