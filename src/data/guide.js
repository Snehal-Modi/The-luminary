// Content for the Rendering Guide page ("What is jewellery rendering?").

export const whyRender = [
  { title: 'Sell before you make', text: 'Show a design to clients, retailers or pre-order customers before any gold is cast or any stone is bought.' },
  { title: 'Perfect, repeatable light', text: 'Jewellery is the hardest subject in photography — tiny, mirrored and transparent. In a render every reflection is placed on purpose.' },
  { title: 'Every variant from one model', text: 'Yellow, rose or white gold; diamond, sapphire or emerald. Change a material and render again — no new samples.' },
  { title: 'One look across a collection', text: 'The same camera, light and shadow for the first piece and the five-hundredth, months apart.' },
]

export const compare = {
  columns: ['', 'Photography', '3D rendering'],
  rows: [
    ['Needs the finished piece', 'Yes — it must exist', 'No — a CAD file or sketch is enough'],
    ['Dust, fingerprints, scratches', 'Retouched out by hand', 'Never there'],
    ['Metal & stone variations', 'A new sample for each', 'A material change'],
    ['Reflections', 'Fought with tents and cards', 'Designed light by light'],
    ['360° views & animation', 'Motorised rigs, reshoots', 'The same scene, more frames'],
    ['Consistency over time', 'Depends on the day’s set-up', 'Identical scene file, forever'],
  ],
}

export const pipeline = [
  { step: '01', title: 'Brief & reference', tag: 'Planning', text: 'What is the piece, who is it for, where will the image live? References fix the mood, metal colour and stone character before any software opens.' },
  { step: '02', title: 'CAD model', tag: 'Geometry', text: 'The jewel is built as precise 3D geometry — shank, head, prongs, gallery, stone seats — at true millimetre scale, usually in Rhino / MatrixGold or sculpted in ZBrush.' },
  { step: '03', title: 'Scene preparation', tag: 'Geometry', text: 'Edges are softened with micro-bevels (no real edge is perfectly sharp), stones are swapped for accurately cut gem models, and each part is named and grouped by material.' },
  { step: '04', title: 'Materials', tag: 'Nodes', text: 'Every surface gets a material built from shader nodes: how metallic, how rough, how light bends inside it. This is where gold becomes gold and a diamond gets its fire.' },
  { step: '05', title: 'Lighting', tag: 'Nodes', text: 'A studio is built around the piece: an HDRI environment for rich reflections, softboxes for shape, small hard lights to wake up the facets.' },
  { step: '06', title: 'Camera', tag: 'Composition', text: 'A long macro lens (85–120 mm) keeps proportions true. Depth of field is set shallow enough to feel photographic, deep enough to keep the stone sharp.' },
  { step: '07', title: 'Render', tag: 'Simulation', text: 'A path tracer fires millions of virtual light rays and follows each bounce through metal and stone. A single 4K still can take minutes to hours.' },
  { step: '08', title: 'Compositing', tag: 'Nodes', text: 'The raw render is denoised, sparkles are given a soft glow, contrast and colour are graded. Small moves — the render should already be right.' },
  { step: '09', title: 'Delivery', tag: 'Output', text: 'Final frames are exported per use: transparent PNGs for the store, wide JPGs for banners, MP4 loops for social.' },
]

/* ── Node graphs ──────────────────────────────────────────────────────────
   Each node: id, title, kind (header colour), x, y, optional w, rows, info.
   Each row : label, optional value, `in` / `out` flags for sockets.
   Each link: [fromNode, fromRowIndex, toNode, toRowIndex]                */
export const nodeGraphs = [
  {
    id: 'gold',
    label: 'Gold',
    title: 'Polished gold',
    intro: 'Metals are simple in principle — fully metallic, tinted, slightly rough — but flawless metal looks fake. This graph adds microscopic variation so highlights break up the way they do on a real polished ring.',
    focus: 'bsdf',
    height: 400,
    nodes: [
      { id: 'coord', title: 'Texture Coordinate', kind: 'input', x: 20, y: 150, w: 160, rows: [{ label: 'Object', out: true }], info: 'Tells the textures where each point of the surface is, in the object’s own space — so the pattern stays glued to the ring as it turns.' },
      { id: 'noise', title: 'Noise Texture', kind: 'texture', x: 225, y: 60, rows: [{ label: 'Vector', in: true }, { label: 'Scale', value: '420' }, { label: 'Detail', value: '8.0' }, { label: 'Fac', out: true }], info: 'Generates a very fine random pattern. At this scale it reads as the micro-scratches and polishing marks every real piece has.' },
      { id: 'ramp', title: 'Color Ramp', kind: 'convert', x: 450, y: 30, rows: [{ label: 'Fac', in: true }, { label: 'Range', value: '0.12 → 0.22' }, { label: 'Color', out: true }], info: 'Remaps the noise into a narrow band of roughness values — mostly mirror-bright, with faintly softer patches.' },
      { id: 'bump', title: 'Bump', kind: 'vector', x: 450, y: 235, rows: [{ label: 'Height', in: true }, { label: 'Strength', value: '0.03' }, { label: 'Normal', out: true }], info: 'Turns the same noise into tiny surface relief without adding geometry, so reflections wobble very slightly.' },
      { id: 'bsdf', title: 'Principled BSDF', kind: 'shader', x: 680, y: 60, w: 200, rows: [{ label: 'Base Color', value: '#FFC356', swatch: '#FFC356' }, { label: 'Metallic', value: '1.00' }, { label: 'Roughness', in: true }, { label: 'Normal', in: true }, { label: 'BSDF', out: true }], info: 'The material itself. Metallic at 1.0 makes it a true conductor; Base Color is the tint of the reflection — a measured value for 24k gold. Roughness and Normal arrive from the texture nodes.' },
      { id: 'out', title: 'Material Output', kind: 'output', x: 930, y: 130, w: 170, rows: [{ label: 'Surface', in: true }], info: 'The end of every material graph: whatever is plugged in here is what the renderer sees.' },
    ],
    links: [['coord', 0, 'noise', 0], ['noise', 3, 'ramp', 0], ['noise', 3, 'bump', 0], ['ramp', 2, 'bsdf', 2], ['bump', 2, 'bsdf', 3], ['bsdf', 4, 'out', 0]],
  },
  {
    id: 'diamond',
    label: 'Diamond',
    title: 'Diamond with fire',
    intro: 'A diamond is clear glass with an extreme bend. Its “fire” — the flashes of colour — exists because red, green and blue light bend by slightly different amounts. This classic graph fakes that physics with three glass shaders, one per colour.',
    focus: 'add2',
    height: 470,
    nodes: [
      { id: 'red', title: 'Glass BSDF · Red', kind: 'shader', x: 30, y: 15, rows: [{ label: 'Color', value: 'Red', swatch: '#ff3b30' }, { label: 'Roughness', value: '0.000' }, { label: 'IOR', value: '2.407' }, { label: 'BSDF', out: true }], info: 'Carries only red light. Red bends the least inside diamond, so it gets the lowest index of refraction.' },
      { id: 'green', title: 'Glass BSDF · Green', kind: 'shader', x: 30, y: 165, rows: [{ label: 'Color', value: 'Green', swatch: '#34c759' }, { label: 'Roughness', value: '0.000' }, { label: 'IOR', value: '2.426' }, { label: 'BSDF', out: true }], info: 'Carries green light with a middle IOR. 2.417 is the textbook single value for diamond; green sits just above it.' },
      { id: 'blue', title: 'Glass BSDF · Blue', kind: 'shader', x: 30, y: 315, rows: [{ label: 'Color', value: 'Blue', swatch: '#0a84ff' }, { label: 'Roughness', value: '0.000' }, { label: 'IOR', value: '2.451' }, { label: 'BSDF', out: true }], info: 'Blue bends the most. The gap between the red and blue IOR (about 0.044) is diamond’s dispersion — the source of its fire.' },
      { id: 'add1', title: 'Add Shader', kind: 'mix', x: 330, y: 95, w: 160, rows: [{ label: 'Shader', in: true }, { label: 'Shader', in: true }, { label: 'Shader', out: true }], info: 'Adds the red and green light back together.' },
      { id: 'add2', title: 'Add Shader', kind: 'mix', x: 580, y: 200, w: 160, rows: [{ label: 'Shader', in: true }, { label: 'Shader', in: true }, { label: 'Shader', out: true }], info: 'Adds blue. Where the three colours overlap they make white again — but at facet edges they separate into rainbow flashes, exactly as in a real stone.' },
      { id: 'out', title: 'Material Output', kind: 'output', x: 840, y: 215, w: 170, rows: [{ label: 'Surface', in: true }], info: 'The finished diamond material. It needs plenty of light bounces in the render settings, or the stone will look dark inside.' },
    ],
    links: [['red', 3, 'add1', 0], ['green', 3, 'add1', 1], ['add1', 2, 'add2', 0], ['blue', 3, 'add2', 1], ['add2', 2, 'out', 0]],
  },
  {
    id: 'light',
    label: 'Lighting',
    title: 'Studio lighting',
    intro: 'Jewellery shows whatever surrounds it. The world graph wraps the scene in a photographed studio (an HDRI) so metal has something beautiful to reflect; separate lights then add shape and sparkle.',
    focus: 'env',
    height: 440,
    nodes: [
      { id: 'coord', title: 'Texture Coordinate', kind: 'input', x: 20, y: 60, w: 165, rows: [{ label: 'Generated', out: true }], info: 'Gives the environment image its directions — where “up” and “forward” are in the sky dome.' },
      { id: 'map', title: 'Mapping', kind: 'vector', x: 230, y: 40, rows: [{ label: 'Vector', in: true }, { label: 'Rotation Z', value: '135°' }, { label: 'Vector', out: true }], info: 'Rotates the whole studio around the jewel. Turning the HDRI is the quickest way to move a highlight along a band.' },
      { id: 'env', title: 'Environment Texture', kind: 'texture', x: 455, y: 40, w: 200, rows: [{ label: 'Vector', in: true }, { label: 'Image', value: 'studio_softbox.hdr' }, { label: 'Color', out: true }], info: 'A 360° high-dynamic-range photograph of a lighting set-up. It lights the scene and appears in every reflection.' },
      { id: 'bg', title: 'Background', kind: 'shader', x: 705, y: 40, w: 170, rows: [{ label: 'Color', in: true }, { label: 'Strength', value: '1.20' }, { label: 'Background', out: true }], info: 'Sets how bright the environment is — the overall exposure of the virtual studio.' },
      { id: 'world', title: 'World Output', kind: 'output', x: 925, y: 60, w: 170, rows: [{ label: 'Surface', in: true }], info: 'The scene’s surroundings: everything the camera and the jewel see beyond the set.' },
      { id: 'key', title: 'Area Light · Key', kind: 'light', x: 120, y: 270, rows: [{ label: 'Shape', value: 'Softbox 1.2 m' }, { label: 'Power', value: '400 W' }, { label: 'Role', value: 'Form' }], info: 'A large soft light from above and to one side. It draws the long clean highlight along the metal and gives the piece its shape.' },
      { id: 'rim', title: 'Area Light · Rim', kind: 'light', x: 455, y: 270, w: 200, rows: [{ label: 'Shape', value: 'Strip 0.2 × 1.5 m' }, { label: 'Power', value: '250 W' }, { label: 'Role', value: 'Edges' }], info: 'A narrow strip behind the piece. It traces a bright line along every edge so the jewel separates from a dark background.' },
      { id: 'pin', title: 'Spot Lights · Sparkle', kind: 'light', x: 790, y: 270, w: 200, rows: [{ label: 'Count', value: '6–12 pin lights' }, { label: 'Size', value: '5 mm' }, { label: 'Role', value: 'Fire' }], info: 'Tiny, hard lights scattered around the stones. Diamonds only sparkle under small bright sources — this is the jeweller’s showcase trick, rebuilt in 3D.' },
    ],
    links: [['coord', 0, 'map', 0], ['map', 2, 'env', 0], ['env', 2, 'bg', 0], ['bg', 2, 'world', 0]],
  },
  {
    id: 'comp',
    label: 'Compositing',
    title: 'Compositing & finish',
    intro: 'After rendering, a second node graph polishes the picture itself: cleaning noise, adding the optical glow a real lens would give a bright sparkle, and grading the colour.',
    focus: 'glare',
    height: 380,
    nodes: [
      { id: 'layers', title: 'Render Layers', kind: 'input', x: 20, y: 105, w: 165, rows: [{ label: 'Image', out: true }, { label: 'Alpha', out: true }], info: 'The raw output of the renderer — the picture, plus a transparency mask for cutting the piece out of its background.' },
      { id: 'denoise', title: 'Denoise', kind: 'filter', x: 235, y: 95, w: 150, rows: [{ label: 'Image', in: true }, { label: 'Image', out: true }], info: 'Path tracing leaves fine grain. The denoiser removes it intelligently so fewer samples (and less render time) are needed.' },
      { id: 'glare', title: 'Glare', kind: 'filter', x: 435, y: 65, rows: [{ label: 'Image', in: true }, { label: 'Type', value: 'Fog Glow' }, { label: 'Threshold', value: '1.0' }, { label: 'Image', out: true }], info: 'Finds only the very brightest pixels — the sparkles — and lets them bloom softly, the way they do through a real camera lens.' },
      { id: 'grade', title: 'Color Balance', kind: 'color', x: 665, y: 65, rows: [{ label: 'Image', in: true }, { label: 'Lift · Gamma · Gain', value: '' }, { label: 'Image', out: true }], info: 'The colour grade: cooler shadows, warmer highlights, deeper blacks. This is where the image takes on the brand’s mood.' },
      { id: 'comp', title: 'Composite', kind: 'output', x: 915, y: 45, w: 170, rows: [{ label: 'Image', in: true }], info: 'The final picture.' },
      { id: 'file', title: 'File Output', kind: 'output', x: 915, y: 190, w: 170, rows: [{ label: 'Image', in: true }, { label: 'Alpha', in: true }, { label: 'Format', value: 'PNG 16-bit' }], info: 'Saves a second copy with a transparent background, ready for a web store or a designer’s layout.' },
    ],
    links: [['layers', 0, 'denoise', 0], ['denoise', 1, 'glare', 0], ['glare', 3, 'grade', 0], ['grade', 2, 'comp', 0], ['grade', 2, 'file', 0], ['layers', 1, 'file', 1]],
  },
]

export const gemTable = [
  { name: 'Diamond', ior: '2.417', dispersion: '0.044', note: 'Highest brilliance and fire of the classic gems' },
  { name: 'Moissanite', ior: '2.65', dispersion: '0.104', note: 'Even more fire than diamond; doubly refractive' },
  { name: 'Cubic zirconia', ior: '2.15–2.18', dispersion: '0.060', note: 'Diamond simulant, slightly glassier' },
  { name: 'Sapphire · Ruby', ior: '1.76–1.77', dispersion: '0.018', note: 'Corundum — colour comes from absorption' },
  { name: 'Tanzanite', ior: '1.69–1.70', dispersion: '0.021', note: 'Shifts blue to violet with viewing angle' },
  { name: 'Topaz', ior: '1.61–1.64', dispersion: '0.014', note: 'Bright and clean, low fire' },
  { name: 'Emerald · Aquamarine', ior: '1.57–1.59', dispersion: '0.014', note: 'Beryl — emeralds need visible inclusions to look real' },
  { name: 'Amethyst · Quartz', ior: '1.54–1.55', dispersion: '0.013', note: 'Soft sparkle, strong body colour' },
]

export const metalTable = [
  { name: 'Yellow gold', color: '#FFC356', rough: '0.10–0.20' },
  { name: 'Rose gold', color: '#F0B79E', rough: '0.10–0.20' },
  { name: 'White gold', color: '#E6E1D6', rough: '0.08–0.18' },
  { name: 'Platinum', color: '#D5D0C8', rough: '0.10–0.25' },
  { name: 'Silver', color: '#FCFAF5', rough: '0.05–0.15' },
]

export const renderSettings = [
  { name: 'Render engine', value: 'Path tracing', note: 'Physically simulates light — essential for gems' },
  { name: 'Samples', value: '1,000–4,000+', note: 'More samples, less grain, longer render' },
  { name: 'Light bounces', value: '24–64 transmission', note: 'Light must bounce many times inside a stone' },
  { name: 'Caustics', value: 'On', note: 'The bright patterns a gem throws onto the surface beneath' },
  { name: 'Resolution', value: '4K–8K stills', note: '1080p or 4K for animation' },
  { name: 'Colour', value: '16/32-bit, filmic view', note: 'Keeps detail in the brightest sparkles' },
]

export const glossary = [
  ['Node', 'A box that does one job — make a pattern, define a surface, blur an image. Nodes are wired together left to right into a graph.'],
  ['Shader / BSDF', 'The rule for how a surface responds to light: reflect it, bend it, absorb it.'],
  ['IOR', 'Index of refraction — how sharply light bends entering a material. Diamond: 2.417.'],
  ['Dispersion', 'Different colours bending by different amounts, splitting white light into spectral “fire”.'],
  ['HDRI', 'A 360° high-dynamic-range photo used to light a scene and fill its reflections.'],
  ['Path tracing', 'Rendering by following light rays as they bounce through the scene, like physics does.'],
  ['Samples', 'How many rays are traced per pixel. More samples give a cleaner image.'],
  ['Caustics', 'Focused light patterns cast by a gem or polished metal onto nearby surfaces.'],
  ['Denoising', 'Removing leftover grain from a render with an AI or statistical filter.'],
  ['Bevel', 'A tiny rounded edge. Real metal always has one; it is what catches an edge highlight.'],
  ['Turntable', 'A looping 360° rotation of the piece.'],
  ['Render pass', 'A separate layer of the image (reflections, shadows, mask) used in compositing.'],
  ['Depth of field', 'The zone of sharp focus. Macro jewellery shots have very little of it.'],
  ['Pavé', 'Many small stones set close together so the surface seems paved with diamonds.'],
]

export const toolkit = [
  { group: 'Modelling', items: ['Rhino', 'MatrixGold', 'ZBrush', 'Blender'] },
  { group: 'Rendering', items: ['Blender Cycles', 'KeyShot', 'V-Ray'] },
  { group: 'Finishing', items: ['Photoshop', 'After Effects', 'DaVinci Resolve'] },
]
