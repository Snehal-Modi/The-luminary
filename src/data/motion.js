// Muted, looping clips. `start` (seconds) picks the frame shown before playback
// begins, so a clip that opens on black still has a good resting image.
const START = {
  'motion-ringbox': 6,
  'motion-box-reveal': 6,
  'motion-wedding-case': 6,
  'motion-table': 6,
  'motion-ring': 0,
  'motion-bracelet': 0,
}

const clip = (file, title, category, description = '') => ({
  id: file,
  title,
  category,
  description,
  src: `/assets/motion/${file}.mp4#t=${START[file] ?? 2}`,
})

export const motionFeature = clip(
  'motion-ring',
  'The turntable',
  'Render loop · 360°',
  'Every piece is lit, turned and filmed in a virtual studio before a single gram of metal is cut. This is the ring, caught mid-rotation.',
)

export const turntables = [
  clip('motion-ringbox', 'Reveal', 'Box open · Black field'),
  clip('motion-box-reveal', 'The Question', 'Box open · Hand held'),
  clip('motion-solitaire', 'Solitaire', 'Slow push-in'),
  clip('motion-bands', 'Bands', 'Rack focus'),
  clip('motion-ring-case', 'Case study', 'Macro pan'),
  clip('motion-table', 'Corner light', 'Macro · Shallow focus'),
  clip('motion-wedding-case', 'Promise', 'Macro pan'),
  clip('motion-bracelet', 'Cuff', 'Macro orbit'),
]

export const stoneClips = [
  clip('motion-gemstones', 'Colour suite', 'Faceted stones · Turntable'),
  clip('motion-gems-dark', 'Sorting', 'Rough stones · In hand'),
  clip('motion-red-jewels', 'Ruby light', 'Back-lit stones'),
  clip('motion-crystals', 'Refraction', 'Crystal · Rotation'),
  clip('motion-necklaces', 'Display', 'Collection pass'),
]

export const processClips = [
  clip(
    'motion-polish',
    'From wireframe to fire',
    'Process · The finishing pass',
    'The final render mimics the last stage of the craft — the polishing wheel, the moment a surface becomes a mirror. Light is the material we work in.',
  ),
  clip(
    'motion-polish-2',
    'Facet by facet',
    'Process · Cutting the stone',
    'A stone only sparkles if its angles are right. In a render the same rule holds: the facet geometry is modelled to real proportions before any light is added.',
  ),
]

export const ambient = {
  lightleaks: clip('ambient-lightleaks', 'Light leaks', 'Ambient'),
  goldParticles: clip('ambient-gold-particles', 'Gold dust', 'Ambient'),
  liquidGold: clip('ambient-liquid-gold', 'Liquid gold', 'Ambient'),
  goldWave: clip('ambient-gold-wave', 'Gold wave', 'Ambient'),
}

export const allClips = [motionFeature, ...turntables, ...stoneClips, ...processClips]
