/* ─────────────────────────────────────────────────────────────────────────
   Hevin Bhagat — portfolio content.

   ⚠  Entries marked `sample: true` are PLACEHOLDERS showing the layout.
      Replace the text with the real institute / employer / dates and delete
      the `sample` flag. Nothing else needs to change.

   Portrait: save a photo as  public/assets/portfolio/hevin-bhagat.jpg
   then set `portrait` below to '/assets/portfolio/hevin-bhagat.jpg'.
   Until then a gold "HB" monogram is shown in its place.
   ───────────────────────────────────────────────────────────────────────── */

export const person = {
  name: 'Hevin Bhagat',
  role: 'Jewellery Rendering Artist & CAD Designer',
  portrait: '', // e.g. '/assets/portfolio/hevin-bhagat.jpg'
  intro: 'I build jewellery in three dimensions and light it until it looks like something you could pick up — stills, turntables and full collections, rendered before the piece is made.',
  bio: [
    'My work sits between the bench and the camera. I model a piece the way it will be manufactured — real wall thicknesses, real prongs, stones cut to true proportions — and then treat the render like a photo shoot: a set, a key light, a reason for every reflection.',
    'The Luminary is the studio I run for that work. Designers and brands come with a CAD file, a sketch or only an idea, and leave with imagery ready for a storefront, a campaign or a client presentation.',
  ],
  facts: [
    { label: 'Studio', value: 'The Luminary' },
    { label: 'Focus', value: 'Photoreal jewellery rendering' },
    { label: 'Works with', value: 'Designers, brands, manufacturers' },
    { label: 'Based', value: 'Remote · Worldwide' },
  ],
}

export const offerings = [
  { title: 'Photoreal still rendering', text: 'Hero and catalogue images of rings, necklaces, earrings and bracelets.' },
  { title: '360° turntables & animation', text: 'Looping product spins and short cinematic films.' },
  { title: 'Jewellery CAD modelling', text: 'From sketch or reference to a clean, production-aware 3D model.' },
  { title: 'Material & lighting look-dev', text: 'Custom metal, gemstone and studio-light set-ups for a brand.' },
  { title: 'Metal & stone variations', text: 'One design shown in every gold colour and stone option.' },
  { title: 'Retouching & compositing', text: 'Finishing, colour grading and layout-ready crops.' },
]

export const skills = [
  { group: 'Rendering', items: ['Photoreal lighting', 'Gemstone shaders & dispersion', 'Metal look-dev', 'Caustics', 'Compositing', 'Colour grading'] },
  { group: 'Modelling', items: ['Jewellery CAD', 'Stone setting & pavé layout', 'Subdivision sculpting', 'Production-aware geometry'] },
  { group: 'Software', items: ['Rhino', 'MatrixGold', 'Blender Cycles', 'KeyShot', 'ZBrush', 'Photoshop', 'After Effects'] },
  { group: 'Jewellery knowledge', items: ['Diamond cuts & proportions', 'Gem optics', 'Metal alloys & finishes', 'Manufacturing constraints'] },
]

export const experience = [
  {
    period: 'Present',
    title: 'Founder & Rendering Artist',
    place: 'The Luminary',
    text: 'Independent studio for photoreal jewellery stills and motion. End-to-end delivery: modelling, look development, rendering and finishing.',
  },
  {
    sample: true,
    period: '20XX — 20XX',
    title: 'Jewellery CAD Designer',
    place: 'Company name · City',
    text: 'Describe the role here — the kind of pieces modelled, the team, the software, a result you are proud of.',
  },
  {
    sample: true,
    period: '20XX — 20XX',
    title: 'Freelance 3D Jewellery Artist',
    place: 'Clients / platform',
    text: 'Describe the freelance work here — typical clients, number of pieces, kinds of deliverables.',
  },
]

export const education = [
  { sample: true, period: '20XX — 20XX', title: 'Degree or diploma title', place: 'Institute name · City', text: 'Field of study, specialisation or final project.' },
  { sample: true, period: '20XX — 20XX', title: 'Jewellery design / CAD programme', place: 'Institute name · City', text: 'Key subjects — design, gemmology, CAD, manufacturing.' },
]

export const certifications = [
  { sample: true, year: '20XX', title: 'Jewellery CAD certification', issuer: 'Issuing institute' },
  { sample: true, year: '20XX', title: '3D rendering / visualisation certificate', issuer: 'Issuing institute or platform' },
  { sample: true, year: '20XX', title: 'Diamond & gemstone fundamentals', issuer: 'Issuing body' },
]

// Stills shown under "Selected work" — ids from data/renderings.js
export const selectedWork = ['etoile', 'azure', 'emerald-cut', 'sovereign', 'corolla', 'chandelier', 'trio', 'midnight-line']
