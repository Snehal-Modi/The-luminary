import { useEffect, useState } from 'react'
import './IntroSequence.css'

const titleLines = [
  { className: 'intro-sequence-line-small', characters: ['T', 'H', 'E'] },
  { className: 'intro-sequence-line-large', characters: ['L', 'U', 'M', 'I', 'N', 'A', 'R', 'Y'] },
]

const SEEN_KEY = 'luminary-intro-seen'

function hasSeenIntro() {
  try {
    return window.sessionStorage.getItem(SEEN_KEY) === '1'
  } catch {
    return false
  }
}

// Opening title card. Plays once per browser session, then stays out of the way.
function IntroSequence() {
  const [isLeaving, setIsLeaving] = useState(false)
  const [isComplete, setIsComplete] = useState(hasSeenIntro)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  useEffect(() => {
    if (isComplete) return undefined

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReducedMotion(mediaQuery.matches)

    const leaveDelay = mediaQuery.matches ? 700 : 2900
    const leaveTimer = window.setTimeout(() => setIsLeaving(true), leaveDelay)
    const removeTimer = window.setTimeout(() => {
      setIsComplete(true)
      try {
        window.sessionStorage.setItem(SEEN_KEY, '1')
      } catch {
        /* private mode — just don't remember */
      }
    }, leaveDelay + 550)

    return () => {
      window.clearTimeout(leaveTimer)
      window.clearTimeout(removeTimer)
    }
  }, [isComplete])

  if (isComplete) return null

  return (
    <div
      className={`intro-sequence${isLeaving ? ' intro-sequence-leaving' : ''}${prefersReducedMotion ? ' intro-sequence-reduced' : ''}`}
      aria-hidden="true"
      onClick={() => setIsLeaving(true)}
    >
      <div className="intro-sequence-content">
        <p className="intro-sequence-kicker">The atelier opens</p>
        <span className="intro-sequence-rule" />
        <h1 className="intro-sequence-title">
          {titleLines.map((line) => (
            <span className={`intro-sequence-line ${line.className}`} key={line.className}>
              {line.characters.map((character, index) => (
                <span className="intro-sequence-character" key={`${character}-${index}`}>{character}</span>
              ))}
            </span>
          ))}
        </h1>
        <p className="intro-sequence-credit"><span>Rendering by</span><strong>Hevin Bhagat</strong></p>
      </div>
    </div>
  )
}

export default IntroSequence
