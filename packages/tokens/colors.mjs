// Source measurements from both root blocks in the TwinDesk stylesheet.
const palette = {
  paper: '#fcfaf5', 'paper-2': '#ffffff', ink: '#2a2620', pencil: '#6f6857',
  faint: '#d8d1c1', blue: '#2f5bd3', red: '#d9472f', green: '#2f9e5b',
  hl: '#ffde59bf', 'hl-pink': '#ff92ba99', 'hl-green': '#8ce296a6',
  'hl-orange': '#ffb2669e', 'hl-purple': '#c4a0ff8c', 'hl-cyan': '#6ed6e68c',
  'hl-blue': '#8cbeff80', 'hl-violet': '#a082ff73', tape: '#ffeca0b3',
  'note-yellow': '#fff3a8', 'note-pink': '#ffd3e2', 'note-blue': '#d6e8ff',
  'note-green': '#d7f5d9', 'note-orange': '#ffe2c4', 'note-purple': '#e6dcff',
  violet: '#6a48e8', grid: '#6ea0d214', 'shadow-ink': '#2a2620cc',
  backdrop: '#2a262073', scene: '#fdf0d8', hint: '#fff3b0',
}

const channel = (v) => Math.round(v * 255).toString(16).padStart(2, '0')
const hex = (values) => '#' + values.map(channel).join('')
const rgb = (color) => color.slice(1, 7).match(/../g).map((n) => parseInt(n, 16) / 255)
const decode = (x) => x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4
const encode = (x) => x <= .0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - .055

export function composite(color, surface) {
  const alpha = parseInt(color.slice(7) || 'ff', 16) / 255
  const base = rgb(surface)
  return hex(rgb(color).map((c, i) => c * alpha + base[i] * (1 - alpha)))
}

export function contrast(a, b) {
  const luminance = (c) => {
    const [r, g, blue] = rgb(c).map(decode)
    return .2126 * r + .7152 * g + .0722 * blue + .05
  }
  const ratio = luminance(a) / luminance(b)
  return Math.max(ratio, 1 / ratio)
}

// Linear sRGB <-> OKLab. Scaling a,b together retains the OKLCH hue.
// https://bottosson.github.io/posts/oklab/
function lab(color) {
  const [r, g, b] = rgb(color).map(decode)
  const l = Math.cbrt(.4122214708 * r + .5363325363 * g + .0514459929 * b)
  const m = Math.cbrt(.2119034982 * r + .6806995451 * g + .1073969566 * b)
  const s = Math.cbrt(.0883024619 * r + .2817188376 * g + .6299787005 * b)
  return [
    .2104542553 * l + .793617785 * m - .0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + .4505937099 * s,
    .0259040371 * l + .7827717662 * m - .808675766 * s,
  ]
}

function recolor(source, L) {
  const [, a, b] = lab(source)
  for (let i = 100; i >= 0; i--) {
    const k = i / 100
    const l = (L + k * (.3963377774 * a + .2158037573 * b)) ** 3
    const m = (L - k * (.1055613458 * a + .0638541728 * b)) ** 3
    const s = (L - k * (.0894841775 * a + 1.291485548 * b)) ** 3
    const linear = [
      4.0767416621 * l - 3.3077115913 * m + .2309699292 * s,
      -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s,
      -.0041960863 * l - .7034186147 * m + 1.707614701 * s,
    ]
    if (linear.every((x) => x >= 0 && x <= 1)) return hex(linear.map(encode))
  }
  throw new Error('No in-gamut solution for ' + source)
}

function readable(source, surfaces, step) {
  const [start] = lab(source)
  for (let L = start; L > 0 && L < 1; L += step) {
    const color = recolor(source, L)
    if (surfaces.every((surface) => contrast(color, surface) >= 4.5)) return color
  }
  throw new Error('No readable color for ' + source)
}

function visible(source, alpha, surfaces, min) {
  for (let L = lab(surfaces[0])[0]; L < 1; L += .001) {
    const color = recolor(source, L) + alpha
    if (surfaces.every((surface) => contrast(composite(color, surface), surface) >= min)) return color
  }
  throw new Error('No visible color for ' + source)
}

const lift = (color, by) => {
  const L = lab(color)[0] + by
  return recolor(color, Math.min(.99, Math.max(.01, L)))
}
const tone = (color, L) => recolor(color, L)
/** First candidate that reads on the surface, else the closer of black and white. */
function legible(surface, candidates) {
  const fit = candidates.find((color) => contrast(color, surface) >= 4.5)
  return fit ?? (contrast('#000000', surface) >= contrast('#ffffff', surface) ? '#000000' : '#ffffff')
}
/** Keep a chosen text color when it reads. Otherwise lift it until it does. */
function lightText(color, surfaces) {
  const min = 4.5
  if (surfaces.every((surface) => contrast(color, surface) >= min)) return color
  for (let L = lab(color)[0]; L < 1; L += .001) {
    const next = recolor(color, L)
    if (surfaces.every((surface) => contrast(next, surface) >= min)) return next
  }
  return '#ffffff'
}

const HEX = /^#[\da-f]{6}$/
/** Highest OKLab lightness accepted for a dark canvas. */
export const MAX_CANVAS = .36
export const seedNames = [
  'paper', 'card', 'ink', 'pencil', 'border', 'faint', 'shadow', 'marker', 'note',
  'blue', 'red', 'note-yellow', 'note-pink', 'note-blue', 'note-green', 'note-orange', 'note-purple',
]

/**
 * Build a complete dark token set from a few seeds. Only paper and marker are
 * required. Missing seeds come from those two, and every text color, outline and
 * offset shadow is lifted until it meets the same contrast floor the tests use.
 */
export function createDark(seeds) {
  const s = {}
  for (const [key, value] of Object.entries(seeds)) {
    if (value === undefined) continue
    if (!seedNames.includes(key)) throw new Error('Unknown theme color: ' + key)
    const color = String(value).toLowerCase()
    if (!HEX.test(color)) throw new Error('Expected a #rrggbb color for ' + key + ', received ' + value)
    s[key] = color
  }
  if (!s.paper || !s.marker) throw new Error('A theme needs paper and marker colors.')
  if (lab(s.paper)[0] > MAX_CANVAS) s.paper = tone(s.paper, MAX_CANVAS)
  const paper = s.paper
  let card = s.card ?? lift(paper, .045)
  if (lab(card)[0] > MAX_CANVAS + .06) card = tone(card, MAX_CANVAS + .06)
  const surfaces = [paper, card]
  const text = (color) => lightText(color, surfaces)
  const ink = text(s.ink ?? tone(paper, .96))
  const notes = {
    'note-yellow': '#70480f', 'note-pink': '#54304a', 'note-blue': '#2b437a',
    'note-green': '#1f4d48', 'note-orange': '#73402a', 'note-purple': '#463a78',
  }
  for (const key of Object.keys(notes)) notes[key] = s[key] ?? notes[key]
  // One text color covers every note surface, so pick the one that reads on all.
  const onNotes = [ink, paper].find((color) =>
    Object.values(notes).every((surface) => contrast(color, surface) >= 4.5))
  if (!onNotes) for (const key of Object.keys(notes)) {
    while (contrast(ink, notes[key]) < 4.5) notes[key] = lift(notes[key], -.01)
  }
  const note = s.note ?? recolor(palette.tape, .92)
  // Translucent marker washes sit under ink, so mirror them around the canvas.
  const wash = {}
  for (const key of Object.keys(palette).filter((name) => name.startsWith('hl'))) {
    let L = Math.min(.42, 1.2 - lab(palette[key])[0])
    do wash[key] = tone(palette[key], L) + palette[key].slice(7)
    while (contrast(composite(wash[key], paper), ink) < 4.5 && (L -= .01) > .05)
  }
  const shadow = s.shadow ?? visible(paper, '', surfaces, 3)
  const p = {
    ...palette, ...wash, ...notes, paper, 'paper-2': card, ink,
    pencil: text(s.pencil ?? tone(paper, .74)),
    faint: s.faint ?? tone(paper, .42),
    blue: text(s.blue ?? tone(palette.blue, .76)),
    red: text(s.red ?? tone(palette.red, .75)),
    green: text(tone(palette.green, .76)),
    violet: text(tone(palette.violet, .76)),
    tape: note,
    'note-ink': onNotes ?? ink,
    grid: palette.grid,
    'shadow-ink': surfaces.every((surface) => contrast(shadow, surface) >= 3)
      ? shadow : visible(shadow, '', surfaces, 3),
    backdrop: tone(paper, lab(paper)[0] / 2) + '99',
    scene: lift(paper, .09),
    hint: notes['note-yellow'],
  }
  const line = text(s.border ?? tone(paper, .82))
  const inks = [paper, ink]
  return roles(p, {
    line,
    primary: [s.marker, legible(s.marker, inks)],
    accent: [note, legible(note, inks)],
    danger: [p.red, legible(p.red, inks)],
  })
}

function roles(p, { line, primary, accent, danger }) {
  const colors = { ...p }
  const pair = (key, surface, text = p.ink) => {
    colors[key] = surface
    colors[key + '-foreground'] = text
  }
  pair('background', p.paper)
  colors.foreground = p.ink
  pair('foreground', p.ink, p.paper)
  pair('primary', ...primary)
  for (const key of ['secondary', 'card', 'popover', 'input']) pair(key, p['paper-2'])
  pair('muted', p.paper, p.pencil)
  pair('accent', ...accent)
  pair('destructive', ...danger)
  pair('success', p['note-green'], p['note-ink'])
  pair('warning', p['note-yellow'], p['note-ink'])
  pair('info', p['note-blue'], p['note-ink'])
  pair('error', p['note-pink'], p['note-ink'])
  pair('border', line, p.paper)
  pair('ring', p.blue, p.paper)
  pair('link', p.blue, p.paper)
  return colors
}

export const light = roles({ ...palette, 'note-ink': palette.ink }, {
  line: palette.ink,
  primary: [composite(palette.hl, palette.paper), palette.ink],
  accent: [palette['note-yellow'], palette.ink],
  danger: [readable(palette.red, [palette['paper-2']], -.001), palette['paper-2']],
})
export const sourceNames = Object.keys(palette)
