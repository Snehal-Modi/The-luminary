import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero/PageHero.jsx'
import CtaBand from '../components/CtaBand/CtaBand.jsx'
import Reveal from '../components/Reveal/Reveal.jsx'
import NodeGraph from '../components/NodeGraph/NodeGraph.jsx'
import Ornament from '../components/Ornament.jsx'
import {
  compare, gemTable, glossary, metalTable, nodeGraphs, pipeline, renderSettings, toolkit, whyRender,
} from '../data/guide.js'

const contents = [
  ['#what', 'What it is'],
  ['#why', 'Why render'],
  ['#structure', 'The structure'],
  ['#nodes', 'Rendering nodes'],
  ['#values', 'Gem & metal values'],
  ['#settings', 'Render settings'],
  ['#glossary', 'Glossary'],
]

function Guide() {
  return (
    <>
      <PageHero
        crumb="Rendering Guide"
        eyebrow="IV · The guide"
        title={<>What is <em>jewellery rendering?</em></>}
        lede="A plain-language tour of how a jewel becomes a photoreal image without ever meeting a camera — the pipeline, the node graphs, and the numbers behind the sparkle."
        image="/assets/renderings/emerald-cut.jpg"
        position="50% 52%"
      >
        <nav className="page-hero-meta" aria-label="On this page">
          {contents.map(([href, label]) => <a className="chip" href={href} key={href}>{label}</a>)}
        </nav>
      </PageHero>

      {/* Definition */}
      <section className="section" id="what">
        <div className="container split">
          <Reveal>
            <p className="eyebrow">In one sentence</p>
            <h2 className="display">A photograph, <em>computed</em> instead of taken.</h2>
          </Reveal>
          <Reveal className="prose" delay={60}>
            <p className="lede">
              Jewellery rendering is the craft of producing a lifelike image or film of a piece from a
              3D model. Software simulates how real light would travel through the scene — bouncing
              off polished gold, bending and splitting inside a diamond — and records the result
              pixel by pixel.
            </p>
            <p>
              Three ingredients decide everything: <strong>geometry</strong> (the exact shape of the
              piece), <strong>materials</strong> (how each surface treats light) and <strong>lighting</strong> (what
              there is to reflect). Get all three physically right and the image is indistinguishable
              from a studio photograph — except that nothing in it had to exist.
            </p>
            <div className="formula" role="img" aria-label="Geometry plus materials plus light equals render">
              <span>Geometry</span><i>+</i><span>Materials</span><i>+</i><span>Light</span><i>=</i><span className="formula-result">Render</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Why */}
      <section className="section section-sand section-rule" id="why">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow">Why brands render</p>
            <h2 className="display">Four reasons, <em>all practical.</em></h2>
          </Reveal>
          <div className="card-grid card-grid-4">
            {whyRender.map((item, index) => (
              <Reveal className="royal-card" key={item.title} delay={index * 50}>
                <span className="royal-card-numeral">{['I', 'II', 'III', 'IV'][index]}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="table-wrap" style={{ marginTop: 'clamp(2.5rem, 5vw, 4rem)' }}>
            <table className="royal-table">
              <caption>Photography and rendering, side by side</caption>
              <thead>
                <tr>{compare.columns.map((column) => <th scope="col" key={column}>{column}</th>)}</tr>
              </thead>
              <tbody>
                {compare.rows.map(([label, photo, render]) => (
                  <tr key={label}>
                    <th scope="row">{label}</th>
                    <td>{photo}</td>
                    <td className="is-gold">{render}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      {/* Pipeline */}
      <section className="section section-dark" id="structure">
        <div className="container">
          <Reveal className="section-head section-head-center">
            <p className="eyebrow eyebrow-center">The structure</p>
            <h2 className="display">Nine stages, <em>sketch to screen.</em></h2>
            <p className="lede">Every render — one ring or a hundred — follows the same path. The stages marked “Nodes” are built as node graphs, explained in the next section.</p>
          </Reveal>
          <ol className="pipeline">
            {pipeline.map((stage, index) => (
              <Reveal as="li" key={stage.step} delay={(index % 3) * 40} className={stage.tag === 'Nodes' ? 'is-node' : ''}>
                <span className="pipeline-step">{stage.step}</span>
                <span className="pipeline-tag">{stage.tag}</span>
                <h3>{stage.title}</h3>
                <p>{stage.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Nodes */}
      <section className="section" id="nodes">
        <div className="container">
          <div className="split" style={{ marginBottom: 'clamp(2rem, 4vw, 3.5rem)' }}>
            <Reveal>
              <p className="eyebrow">Rendering nodes</p>
              <h2 className="display">Small boxes, <em>wired together.</em></h2>
            </Reveal>
            <Reveal className="prose" delay={60}>
              <p className="lede">
                Modern render software builds materials, lighting and final polish from
                <strong> nodes</strong>. A node is a box that does exactly one job. Data flows in through
                sockets on its left, out through sockets on its right, and along wires to the next node.
              </p>
              <ul className="node-anatomy">
                <li><span data-k="in" />Inputs on the left — what the node receives</li>
                <li><span data-k="out" />Outputs on the right — what it passes on</li>
                <li><span data-k="wire" />Wires carry colour, numbers or whole shaders</li>
                <li><span data-k="end" />Every graph ends in one Output node</li>
              </ul>
            </Reveal>
          </div>
          <Reveal><NodeGraph graphs={nodeGraphs} /></Reveal>
          <p className="footnote">
            Node names follow Blender&rsquo;s Cycles renderer, a common choice for jewellery work. KeyShot, V-Ray
            and others use different names for the same ideas. Values are typical starting points, not fixed rules.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="section section-sand section-rule" id="values">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow">The numbers behind the sparkle</p>
            <h2 className="display">Every stone has <em>its own optics.</em></h2>
            <p className="lede">A render only looks real when stones use their measured values. IOR sets brilliance; dispersion sets fire.</p>
          </Reveal>
          <div className="values-grid">
            <Reveal className="table-wrap">
              <table className="royal-table">
                <caption>Gemstone optical values</caption>
                <thead>
                  <tr><th scope="col">Stone</th><th scope="col">IOR</th><th scope="col">Dispersion</th><th scope="col">In the render</th></tr>
                </thead>
                <tbody>
                  {gemTable.map((gem) => (
                    <tr key={gem.name}>
                      <th scope="row">{gem.name}</th>
                      <td className="is-mono">{gem.ior}</td>
                      <td className="is-mono">{gem.dispersion}</td>
                      <td>{gem.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Reveal>
            <Reveal delay={60}>
              <h3 className="values-title">Precious metals</h3>
              <ul className="metal-list">
                {metalTable.map((metal) => (
                  <li key={metal.name}>
                    <span className="metal-swatch" style={{ '--metal': metal.color }} aria-hidden="true" />
                    <span>
                      <strong>{metal.name}</strong>
                      <small>Base {metal.color} · Roughness {metal.rough}</small>
                    </span>
                  </li>
                ))}
              </ul>
              <p className="footnote">All metals: Metallic 1.0. Alloy colours are approximate and tuned by eye against a reference.</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Settings + tools */}
      <section className="section section-dark" id="settings">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow">Render settings</p>
            <h2 className="display">What the computer is <em>told to do.</em></h2>
          </Reveal>
          <div className="settings-grid">
            {renderSettings.map((setting, index) => (
              <Reveal className="setting" key={setting.name} delay={(index % 3) * 40}>
                <span>{setting.name}</span>
                <strong>{setting.value}</strong>
                <p>{setting.note}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="toolkit">
            <h3>Common tools of the trade</h3>
            <div className="toolkit-groups">
              {toolkit.map((group) => (
                <div key={group.group}>
                  <span>{group.group}</span>
                  <p className="chip-row">{group.items.map((item) => <span className="chip" key={item}>{item}</span>)}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Glossary */}
      <section className="section" id="glossary">
        <div className="container">
          <Reveal className="section-head section-head-center">
            <Ornament />
            <h2 className="display" style={{ marginTop: '1.4rem' }}>A short <em>glossary.</em></h2>
          </Reveal>
          <dl className="glossary">
            {glossary.map(([term, meaning], index) => (
              <Reveal key={term} delay={(index % 2) * 40}>
                <dt>{term}</dt>
                <dd>{meaning}</dd>
              </Reveal>
            ))}
          </dl>
          <Reveal className="btn-row" style={{ justifyContent: 'center', marginTop: '3rem' }}>
            <Link className="btn btn-outline" to="/renderings">See it in the renderings</Link>
            <Link className="btn btn-outline" to="/services">How the studio can help</Link>
          </Reveal>
        </div>
      </section>

      <CtaBand title={<>Now see it done <em>to your piece.</em></>} />
    </>
  )
}

export default Guide
