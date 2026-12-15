import { useMemo, useState } from 'react'
import './NodeGraph.css'

const HEAD = 30
const ROW = 24
const PAD = 8
const WIDTH = 1120

const widthOf = (node) => node.w ?? 185
const heightOf = (node) => HEAD + node.rows.length * ROW + PAD
const socketY = (node, row) => node.y + HEAD + row * ROW + ROW / 2

// An interactive shader-node diagram, drawn the way a 3D package shows it:
// boxes (nodes) with sockets, joined left-to-right by wires.
function NodeGraph({ graphs }) {
  const [graphId, setGraphId] = useState(graphs[0].id)
  const graph = graphs.find((item) => item.id === graphId)
  const [picked, setPicked] = useState({})
  const activeId = picked[graphId] ?? graph.focus
  const active = graph.nodes.find((node) => node.id === activeId) ?? graph.nodes[0]
  const byId = useMemo(() => Object.fromEntries(graph.nodes.map((node) => [node.id, node])), [graph])

  const select = (id) => setPicked((state) => ({ ...state, [graphId]: id }))

  return (
    <div className="node-graph">
      <div className="node-graph-tabs" role="tablist" aria-label="Choose a node graph">
        {graphs.map((item) => (
          <button
            type="button"
            role="tab"
            key={item.id}
            aria-selected={item.id === graphId}
            className={`node-graph-tab${item.id === graphId ? ' is-active' : ''}`}
            onClick={() => setGraphId(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="node-graph-head">
        <h3>{graph.title}</h3>
        <p>{graph.intro}</p>
      </div>

      <div className="node-graph-stage" tabIndex={0} aria-label={`${graph.title} node graph — scroll sideways to see all of it`}>
        <svg viewBox={`0 0 ${WIDTH} ${graph.height}`} role="img" aria-label={`${graph.title}: ${graph.nodes.map((node) => node.title).join(', ')}`}>
          <defs>
            <pattern id="node-grid" width="28" height="28" patternUnits="userSpaceOnUse">
              <path d="M28 0H0V28" fill="none" stroke="rgba(246,241,230,0.05)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width={WIDTH} height={graph.height} fill="url(#node-grid)" />

          {graph.links.map(([from, fromRow, to, toRow]) => {
            const a = byId[from]
            const b = byId[to]
            const x1 = a.x + widthOf(a)
            const y1 = socketY(a, fromRow)
            const x2 = b.x
            const y2 = socketY(b, toRow)
            const bend = Math.max(40, (x2 - x1) * 0.5)
            const lit = from === active.id || to === active.id
            const d = `M${x1} ${y1} C${x1 + bend} ${y1} ${x2 - bend} ${y2} ${x2} ${y2}`
            return (
              <g key={`${from}-${fromRow}-${to}-${toRow}`} className={`node-wire${lit ? ' is-lit' : ''}`}>
                <path d={d} className="node-wire-base" />
                <path d={d} className="node-wire-flow" />
              </g>
            )
          })}

          {graph.nodes.map((node) => {
            const w = widthOf(node)
            const h = heightOf(node)
            return (
              <g
                key={node.id}
                className={`node node-${node.kind}${node.id === active.id ? ' is-active' : ''}`}
                transform={`translate(${node.x} ${node.y})`}
                onClick={() => select(node.id)}
                onMouseEnter={() => select(node.id)}
                onFocus={() => select(node.id)}
                onKeyDown={(event) => (event.key === 'Enter' || event.key === ' ') && select(node.id)}
                tabIndex={0}
                role="button"
                aria-label={`${node.title}. ${node.info}`}
              >
                <rect className="node-body" width={w} height={h} rx="7" />
                <path className="node-head" d={`M0 7a7 7 0 0 1 7-7h${w - 14}a7 7 0 0 1 7 7v${HEAD - 7}H0Z`} />
                <text className="node-title" x="12" y="20">{node.title}</text>
                {node.rows.map((row, index) => {
                  const y = HEAD + index * ROW + ROW / 2
                  return (
                    <g key={`${row.label}-${index}`}>
                      {row.in && <circle className="node-socket" cx="0" cy={y} r="5" />}
                      {row.out && <circle className="node-socket" cx={w} cy={y} r="5" />}
                      <text className="node-label" x={row.out && !row.in && !row.value ? w - 12 : 12} y={y + 4} textAnchor={row.out && !row.in && !row.value ? 'end' : 'start'}>
                        {row.label}
                      </text>
                      {row.value && (
                        <>
                          {row.swatch && <rect x={w - 26} y={y - 6} width="14" height="12" rx="2" fill={row.swatch} stroke="rgba(255,255,255,0.4)" strokeWidth="0.5" />}
                          <text className="node-value" x={row.swatch ? w - 32 : w - 12} y={y + 4} textAnchor="end">{row.value}</text>
                        </>
                      )}
                    </g>
                  )
                })}
              </g>
            )
          })}
        </svg>
      </div>
      <p className="node-graph-hint">Tap or hover a node to see what it does · swipe sideways on small screens</p>

      <div className="node-graph-info" aria-live="polite">
        <span className={`node-dot node-dot-${active.kind}`} aria-hidden="true" />
        <div>
          <strong>{active.title}</strong>
          <p>{active.info}</p>
        </div>
      </div>

      <ol className="node-graph-steps">
        {graph.nodes.map((node, index) => (
          <li key={node.id} className={node.id === active.id ? 'is-active' : ''}>
            <button type="button" onClick={() => select(node.id)}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              {node.title}
            </button>
          </li>
        ))}
      </ol>
    </div>
  )
}

export default NodeGraph
