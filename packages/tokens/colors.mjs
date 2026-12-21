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

function darkPalette() {
  const dark = { ...palette, paper: palette.ink, ink: palette.paper }
  const [paper] = lab(palette.paper)
  const [ink] = lab(palette.ink)
  // Lift raised paper from the dark canvas by the original layer distance.
  dark['paper-2'] = recolor(palette.ink, ink + lab(palette['paper-2'])[0] - paper)
  for (const [key, color] of Object.entries(palette)) {
    if (key.startsWith('note-') || key.startsWith('hl') ||
      ['tape', 'scene', 'hint', 'faint', 'pencil'].includes(key)) {
      dark[key] = recolor(color, paper + ink - lab(color)[0]) + color.slice(7)
    }
  }
  const surfaces = [dark.paper, dark['paper-2']]
  for (const key of ['blue', 'violet', 'green', 'red', 'pencil']) {
    dark[key] = readable(dark[key], surfaces, .001)
  }
  // Retain source alpha for the backdrop, which only dims the page.
  dark.backdrop = recolor(palette.ink, ink / 2) + palette.backdrop.slice(7)
  // The hard offset shadow is part of the identity. Paper and ink swap in the
  // dark theme, so the shadow takes the swapped (light) ink. Start from the
  // dark canvas lightness and lift it only until the composited shadow reaches
  // 3:1 against both dark surfaces (WCAG 1.4.11 non-text contrast).
  dark['shadow-ink'] = visible(palette.paper, palette['shadow-ink'].slice(7), surfaces, 3)
  return dark
}

function theme(p, isDark) {
  const colors = { ...p }
  const pair = (key, surface, text = p.ink) => {
    colors[key] = surface
    colors[key + '-foreground'] = text
  }
  pair('background', p.paper)
  colors.foreground = p.ink
  pair('foreground', p.ink, p.paper)
  pair('primary', composite(p.hl, p.paper))
  for (const key of ['secondary', 'card', 'popover', 'input']) pair(key, p['paper-2'])
  pair('muted', p.paper, p.pencil)
  pair('accent', p['note-yellow'])
  const onDanger = isDark ? p.paper : p['paper-2']
  pair('destructive', readable(palette.red, [onDanger], isDark ? .001 : -.001), onDanger)
  pair('success', p['note-green'])
  pair('warning', p['note-yellow'])
  pair('info', p['note-blue'])
  pair('error', p['note-pink'])
  pair('border', p.ink, p.paper)
  pair('ring', p.blue, p.paper)
  pair('link', p.blue, p.paper)
  return colors
}

export const light = theme(palette, false)
export const dark = theme(darkPalette(), true)
export const sourceNames = Object.keys(palette)
