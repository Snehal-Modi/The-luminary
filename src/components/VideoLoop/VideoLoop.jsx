import { useEffect, useRef, useState } from 'react'

// A muted, looping, inline video that only plays while it is on screen.
// Pauses off-screen (saves battery/CPU) and stays paused under reduced-motion.
function VideoLoop({ src, className = '', poster, ...rest }) {
  const ref = useRef(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const play = () => {
      const p = node.play()
      if (p && typeof p.catch === 'function') p.catch(() => {})
    }

    if (reduced || typeof IntersectionObserver === 'undefined') {
      // Load a frame but don't autoplay.
      node.load()
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) play()
          else node.pause()
        })
      },
      { threshold: 0.25 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <video
      ref={ref}
      className={`video-loop${ready ? ' video-loop-ready' : ''}${className ? ` ${className}` : ''}`}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      onLoadedData={() => setReady(true)}
      aria-hidden="true"
      {...rest}
    />
  )
}

export default VideoLoop
