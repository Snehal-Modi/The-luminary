import { useState } from 'react'

function HeroArtwork() {
  const [hasArtwork, setHasArtwork] = useState(true)

  return (
    <div className="hero-artwork" aria-hidden="true">
      {hasArtwork && (
        <img
          src="/assets/hero/hero-trinity.jpg"
          alt=""
          fetchPriority="high"
          onError={() => setHasArtwork(false)}
        />
      )}
    </div>
  )
}

export default HeroArtwork
