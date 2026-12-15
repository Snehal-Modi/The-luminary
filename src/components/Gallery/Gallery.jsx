import Reveal from '../Reveal/Reveal.jsx'
import VideoLoop from '../VideoLoop/VideoLoop.jsx'
import './Gallery.css'

// Masonry of stills. Each card is a button that opens the lightbox.
export function RenderingGrid({ items, onOpen, columns = 3, allowFeature = true }) {
  return (
    <div className={`rendering-grid rendering-grid-${columns}`}>
      {items.map((item, index) => (
        <Reveal
          as="button"
          type="button"
          className={`rendering-card${allowFeature && item.feature ? ' rendering-card-feature' : ''}`}
          key={item.id}
          delay={(index % 3) * 50}
          onClick={() => onOpen?.(index)}
          aria-label={`Open ${item.title} — ${item.detail}`}
        >
          <span className="rendering-card-media">
            <img src={item.image} alt={`${item.title} — ${item.detail}`} loading="lazy" decoding="async" />
            <span className="rendering-card-overlay"><span>{item.description}</span></span>
            <span className="rendering-card-zoom" aria-hidden="true">＋</span>
          </span>
          <span className="rendering-card-meta">
            <span className="rendering-card-index">{item.number}</span>
            <span className="rendering-card-copy">
              <strong>{item.title}</strong>
              <span>{item.detail}</span>
            </span>
          </span>
        </Reveal>
      ))}
    </div>
  )
}

// One looping clip with its caption.
export function ClipCard({ clip, onOpen, delay = 0, ratio = '4 / 5' }) {
  return (
    <Reveal as="button" type="button" className="clip-card" delay={delay} onClick={onOpen} aria-label={`Play ${clip.title}`}>
      <span className="clip-card-media" style={{ aspectRatio: ratio }}>
        <VideoLoop src={clip.src} poster={clip.poster} />
        <span className="clip-card-play" aria-hidden="true">▶</span>
      </span>
      <span className="clip-card-meta">
        <strong>{clip.title}</strong>
        <span>{clip.category}</span>
      </span>
    </Reveal>
  )
}
