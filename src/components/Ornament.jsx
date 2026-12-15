// A small gold divider: line — cut stone — line.
function Ornament({ className = '' }) {
  return (
    <div className={`ornament${className ? ` ${className}` : ''}`} aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M12 2 21 9 12 22 3 9Z" />
        <path d="M3 9h18M8 9l4-7 4 7-4 13Z" />
      </svg>
    </div>
  )
}

export default Ornament
