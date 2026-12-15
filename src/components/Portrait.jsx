import { useState } from 'react'
import { person } from '../data/portfolio.js'

// Shows the portrait photo when person.portrait is set;
// otherwise an engraved gold monogram stands in.
function Portrait({ className = '' }) {
  const [failed, setFailed] = useState(false)
  const initials = person.name.split(' ').map((part) => part[0]).join('')

  return (
    <div className={`portrait gilt${className ? ` ${className}` : ''}`}>
      <div className="portrait-inner">
        {person.portrait && !failed ? (
          <img src={person.portrait} alt={`Portrait of ${person.name}`} onError={() => setFailed(true)} />
        ) : (
          <div className="portrait-monogram" role="img" aria-label={`${person.name} monogram`}>
            <span className="gold-text">{initials}</span>
            <small>{person.name}</small>
          </div>
        )}
      </div>
    </div>
  )
}

export default Portrait
