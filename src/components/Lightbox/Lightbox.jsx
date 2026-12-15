import { useEffect, useRef } from 'react'
import './Lightbox.css'

// Full-screen viewer for stills and clips. Arrow keys step, Esc closes.
function Lightbox({ items, index, onClose, onIndex }) {
  const closeRef = useRef(null)
  const open = index !== null && index >= 0
  const item = open ? items[index] : null

  useEffect(() => {
    if (!open) return undefined
    const step = (delta) => onIndex((index + delta + items.length) % items.length)
    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') step(1)
      if (event.key === 'ArrowLeft') step(-1)
    }
    document.body.classList.add('is-locked')
    window.addEventListener('keydown', onKey)
    closeRef.current?.focus()
    return () => {
      document.body.classList.remove('is-locked')
      window.removeEventListener('keydown', onKey)
    }
  }, [open, index, items.length, onClose, onIndex])

  if (!item) return null
  const step = (delta) => onIndex((index + delta + items.length) % items.length)

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={item.title} onClick={onClose}>
      <button ref={closeRef} type="button" className="lightbox-close" onClick={onClose} aria-label="Close viewer">×</button>
      {items.length > 1 && (
        <>
          <button type="button" className="lightbox-nav lightbox-prev" aria-label="Previous" onClick={(event) => { event.stopPropagation(); step(-1) }}>‹</button>
          <button type="button" className="lightbox-nav lightbox-next" aria-label="Next" onClick={(event) => { event.stopPropagation(); step(1) }}>›</button>
        </>
      )}
      <figure className="lightbox-figure" onClick={(event) => event.stopPropagation()}>
        {item.src ? (
          <video key={item.src} src={item.src} poster={item.poster} autoPlay loop muted playsInline controls />
        ) : (
          <img key={item.image} src={item.image} alt={`${item.title} — ${item.detail}`} />
        )}
        <figcaption>
          <span className="lightbox-count">{String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}</span>
          <strong>{item.title}</strong>
          <span>{item.detail ?? item.category}</span>
          {item.description && <p>{item.description}</p>}
        </figcaption>
      </figure>
    </div>
  )
}

export default Lightbox
