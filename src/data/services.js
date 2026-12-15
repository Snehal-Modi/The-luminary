export const services = [
  {
    id: 'hero-stills',
    number: 'I',
    title: 'Photoreal hero stills',
    summary: 'Campaign-grade images of a single piece — the frame that leads a launch, a homepage or a print spread.',
    image: '/assets/renderings/trinity.jpg',
    includes: [
      'Bespoke scene, surface and lighting design for the piece',
      'Physically accurate metals and gemstones (true IOR, dispersion, cut proportions)',
      'Up to three camera angles per piece',
      'Colour grade, clean-up and sparkle pass',
    ],
    deliverables: ['4K–8K stills', 'JPG · PNG · TIFF', 'Layered file on request'],
    idealFor: 'Launch campaigns, homepage banners, lookbooks, print',
    turnaround: 'First look in about 48 hours',
  },
  {
    id: 'turntables',
    number: 'II',
    title: '360° turntables & animation',
    summary: 'Seamless loops and short films that show how a piece moves through light — built for product pages and social.',
    video: '/assets/motion/motion-ring.mp4',
    includes: [
      'Seamless 360° turntable loop',
      'Hero moves: push-in, orbit, rack focus, box reveal',
      'Animated sparkle that follows the light, never pasted on',
      'Vertical, square and widescreen crops from one render',
    ],
    deliverables: ['1080p or 4K', 'MP4 · WebM · image sequence', '5–20 second loops'],
    idealFor: 'Product pages, reels and stories, in-store screens',
    turnaround: 'Typically 4–7 working days',
  },
  {
    id: 'cad-to-render',
    number: 'III',
    title: 'CAD modelling & CAD-to-render',
    summary: 'From your 3D file — or from a sketch, a photograph, a napkin drawing — to a production-aware model and a finished image.',
    image: '/assets/renderings/ribbon.jpg',
    includes: [
      'Jewellery CAD modelling from sketch or reference',
      'Clean-up of existing files: bevels, prongs, stone seats, scale',
      'Stone layout, pavé and setting detail',
      'Render-ready and manufacture-aware geometry',
    ],
    deliverables: ['3DM · STL · OBJ · STEP', 'Technical views', 'Rendered stills'],
    idealFor: 'Designers with an idea but no model, bespoke commissions',
    turnaround: 'Scoped per piece',
  },
  {
    id: 'catalogue',
    number: 'IV',
    title: 'Catalogue & e-commerce sets',
    summary: 'One light language across an entire range — every SKU at the same angle, scale and shadow, ready for the store.',
    image: '/assets/renderings/blue-hour.jpg',
    includes: [
      'Matched angles, scale and shadows across the collection',
      'Pure white, soft grey or brand-colour backgrounds',
      'Front, three-quarter, side and top views',
      'Transparent-background cut-outs for marketplaces',
    ],
    deliverables: ['2K–4K stills', 'PNG with alpha · JPG', 'Named to your SKU list'],
    idealFor: 'Online stores, marketplaces, line sheets, wholesale decks',
    turnaround: 'Batches delivered on a rolling schedule',
  },
  {
    id: 'variants',
    number: 'V',
    title: 'Metal & stone variations',
    summary: 'Show one design in every metal and every stone without making a single sample.',
    image: '/assets/renderings/topaz-ice.jpg',
    includes: [
      'Yellow, rose and white gold, platinum, silver, two-tone',
      'Diamond, sapphire, ruby, emerald and custom stone colours',
      'Polished, satin, brushed and hammered finishes',
      'Pixel-matched framing for product-page swatches',
    ],
    deliverables: ['Per-variant stills', 'Configurator-ready image sets', 'Optional variant turntables'],
    idealFor: 'Made-to-order brands, custom ring builders, pre-order drops',
    turnaround: 'Fast once the base render is approved',
  },
  {
    id: 'lifestyle',
    number: 'VI',
    title: 'Campaign scenes & retouching',
    summary: 'Styled environments, props and atmosphere — and finishing work on renders or photographs you already have.',
    image: '/assets/renderings/pearl-drop.jpg',
    includes: [
      'Art-directed sets: fabric, stone, florals, packaging',
      'Mood and lighting matched to your brand references',
      'Retouching, dust removal and colour correction',
      'Social crops and layouts with safe space for type',
    ],
    deliverables: ['Campaign stills', 'Layout-ready crops', 'Retouched masters'],
    idealFor: 'Seasonal campaigns, bridal edits, gifting stories',
    turnaround: 'Scoped per campaign',
  },
]

export const process = [
  { step: '01', title: 'Brief', text: 'You share the piece — a CAD file, sketches or photographs — plus references for mood, metal and stones. We agree the shot list.' },
  { step: '02', title: 'Model', text: 'The geometry is built or cleaned: true scale, softened edges, correct stone cuts and seats. Nothing sparkles on a bad model.' },
  { step: '03', title: 'Look development', text: 'Materials and lighting are designed. You receive a first-look frame to approve the direction before full renders.' },
  { step: '04', title: 'Render', text: 'Final frames are path-traced at full resolution with caustics and dispersion — hours of light simulation per image.' },
  { step: '05', title: 'Finish & deliver', text: 'Compositing, sparkle pass and colour grade. Files arrive named, cropped and sized for every place you will use them.' },
]

export const needs = [
  { title: 'A 3D file, if you have one', text: '3DM, STL, OBJ, STEP or a MatrixGold / JewelCAD export. No file? A sketch with measurements is enough to start.' },
  { title: 'Metal & stone details', text: 'Metal colour and finish, stone type, cut, size and count. Reference photos of the real stones help enormously.' },
  { title: 'Mood references', text: 'Two or three images you love — for light, background and atmosphere. They need not be jewellery.' },
  { title: 'Where it will be used', text: 'Web, print, social or screen. This sets resolution, crop and aspect ratio from the first frame.' },
]

export const engagements = [
  { name: 'Single piece', note: 'One jewel, fully art-directed', points: ['One hero scene', 'Up to three angles', 'Two rounds of refinement'] },
  { name: 'Collection', note: 'A range with one light language', points: ['Shared scene and lighting', 'Catalogue + hero frames', 'Metal and stone variants'], featured: true },
  { name: 'Studio partner', note: 'Ongoing monthly rendering', points: ['Priority schedule', 'Consistent brand look-book', 'Stills and motion together'] },
]

export const faqs = [
  { q: 'Do I need a CAD file to start?', a: 'No. A CAD file is the fastest route, but a piece can be modelled from sketches, measurements and reference photographs.' },
  { q: 'Will the render match the finished jewel?', a: 'That is the aim of the whole process. Models are built to real dimensions and stones use measured optical values, so the image behaves like the manufactured piece.' },
  { q: 'Can I show the same design in different metals and stones?', a: 'Yes — once a base render is approved, variations are quick, and every variant shares exactly the same framing for clean product-page swatches.' },
  { q: 'What file formats do you deliver?', a: 'Stills as JPG, PNG (with transparency) or TIFF up to 8K; motion as MP4 or WebM in 1080p or 4K, plus image sequences on request.' },
  { q: 'How is a project priced?', a: 'By the piece and by the scope: complexity of the model, number of angles, stills versus animation. Send the brief and you will get a clear quote before any work begins.' },
  { q: 'How many revisions are included?', a: 'Two rounds on every frame — one at the first-look stage and one on the finished render. Further changes can be added to the quote.' },
]
