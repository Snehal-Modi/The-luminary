import { useMemo, useState } from 'react'
import PageHero from '../components/PageHero/PageHero.jsx'
import Lightbox from '../components/Lightbox/Lightbox.jsx'
import CtaBand from '../components/CtaBand/CtaBand.jsx'
import Reveal from '../components/Reveal/Reveal.jsx'
import { RenderingGrid } from '../components/Gallery/Gallery.jsx'
import { categories, renderings } from '../data/renderings.js'

function Renderings() {
  const [category, setCategory] = useState('All')
  const [open, setOpen] = useState(null)
  const items = useMemo(
    () => (category === 'All' ? renderings : renderings.filter((item) => item.category === category)),
    [category],
  )
  const count = (name) => (name === 'All' ? renderings.length : renderings.filter((item) => item.category === name).length)

  return (
    <>
      <PageHero
        crumb="Renderings"
        eyebrow="I · The stills"
        title={<>Light, <em>held still.</em></>}
        lede="Studies in metal, stone and shadow. Each frame is built from nothing — geometry first, then material, then a single considered light."
        image="/assets/renderings/azure.jpg"
        position="50% 42%"
      >
        <div className="page-hero-meta">
          <span className="chip">{renderings.length} renderings</span>
          <span className="chip">{categories.length - 1} categories</span>
          <span className="chip">4K–8K delivery</span>
        </div>
      </PageHero>

      <section className="section">
        <div className="container">
          <Reveal className="filter-bar" role="group" aria-label="Filter renderings by category">
            {categories.map((name) => (
              <button
                type="button"
                key={name}
                className={`filter-chip${name === category ? ' is-active' : ''}`}
                aria-pressed={name === category}
                onClick={() => setCategory(name)}
              >
                {name} <sup>{count(name)}</sup>
              </button>
            ))}
          </Reveal>

          <RenderingGrid key={category} items={items} onOpen={setOpen} allowFeature={category === 'All'} />
        </div>
      </section>

      <CtaBand
        title={<>Your piece, in <em>this light.</em></>}
        lede="Any jewel on this page could be yours — same care, your design."
      />

      <Lightbox items={items} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </>
  )
}

export default Renderings
