import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readFileSync } from 'node:fs'
import { composite, contrast, createDark, seedNames, themes, defaultTheme, themeCss } from './themes.mjs'
import { layers } from './scale.mjs'

const data = JSON.parse(readFileSync('tokens.json', 'utf8'))
const css = readFileSync('tokens.css', 'utf8')
const roles = [
  'background', 'foreground', 'primary', 'secondary', 'muted', 'accent', 'destructive',
  'border', 'input', 'ring', 'error', 'warning', 'success', 'info', 'card', 'popover', 'link',
]
const aa = (name, surface, fg, threshold = 4.5) => {
  const ratio = contrast(surface, fg)
  assert.ok(ratio >= threshold, name + ' failed with ratio ' + ratio)
}

test('sRGB luminance handles extremes and original failures', () => {
  assert.equal(contrast('#000000', '#ffffff'), 21)
  assert.equal(contrast(data.light.red, data.light.paper).toFixed(2), '4.11')
  assert.equal(contrast(data.light.green, data.light.paper).toFixed(2), '3.27')
  assert.equal(composite('#00000000', '#ffffff'), '#ffffff')
})

const sets = [
  ['light', data.light],
  ...themes.map(({ name, dark }) => ['dark ' + name, dark]),
  // A user may pick only two colors, awkward ones included.
  ['custom minimal', createDark({ paper: '#101418', marker: '#7cf5c4' })],
  ['custom pale canvas', createDark({ paper: '#f0e0d0', marker: '#203060' })],
  ['custom poor text', createDark({ paper: '#2b1d1d', marker: '#808080', ink: '#553333', pencil: '#443333', border: '#2b1d1d', shadow: '#000000', 'note-green': '#77aa77' })],
]
for (const [mode, theme] of sets) {
  test(mode + ' semantic roles pass WCAG AA for ordinary text', () => {
    for (const key of roles) {
      const fg = theme[key + '-foreground']
      assert.match(theme[key], /^#[0-9a-f]{6}$/)
      assert.match(fg, /^#[0-9a-f]{6}$/)
      aa(key, theme[key], fg)
    }
    assert.equal(theme.foreground, theme['background-foreground'])
    for (const [key, value] of Object.entries(theme)) {
      if (key === 'note-ink') continue
      if (key.startsWith('note-')) aa(key, value, theme['note-ink'])
      if (key.startsWith('hl')) aa(key, composite(value, theme.paper), theme.ink)
      if (key === 'tape') aa(key, composite(value, theme.paper), theme['accent-foreground'])
    }
  })

  test(mode + ' focus, outlines and secondary text on paper surfaces', () => {
    for (const surface of [theme.paper, theme.card, theme.input]) {
      aa('ring', surface, theme.ring, 3)
      aa('outline', surface, theme.border, 3)
      aa('muted', surface, theme['muted-foreground'])
      aa('link', surface, theme.link)
    }
    // Light mode keeps the blue ring on tinted surfaces. Dark mode swaps it for the
    // surface's own text color (see the on-surface rules in packages/ui), checked above.
    if (mode === 'light') for (const surface of ['accent', 'primary', 'error', 'warning', 'success', 'info']) {
      aa('ring on ' + surface, theme[surface], theme.ring, 3)
    }
    // The hard offset shadow carries the paper identity and must stay visible.
    for (const surface of [theme.paper, theme.card]) {
      aa('offset shadow', surface, composite(theme['shadow-ink'], surface), 3)
    }
  })
}

test('aliases and provenance agree across JSON, CSS and Tailwind', () => {
  assert.deepEqual(Object.keys(data.light), Object.keys(data.dark))
  assert.deepEqual(data.derived.dark, Object.keys(data.dark))
  for (const group of ['light', 'dark', 'scale']) {
    for (const [name, value] of Object.entries(data[group])) {
      const derived = data.derived[group].includes(name)
      assert.ok(css.includes('--' + name + ': ' + value + ';' + (derived ? ' /* derived */' : '')), name)
      if (group === 'light') assert.ok(css.includes('--color-' + name + ': var(--' + name + ');'))
    }
  }
  for (const line of css.split("\n")) if (line.trim().startsWith("--")) assert.ok(line.includes(";"), line)
  const keys = new Set([...Object.keys(data.scale), ...Object.keys(data.light)])
  for (const [, name] of css.matchAll(/var\(--([\w-]+)\)/g)) assert.ok(keys.has(name), name)
})

test('spacing uses the four-pixel grid and portal layers are strictly ordered', () => {
  for (let i = 1; i <= 16; i++) assert.equal(data.scale['space-' + i], i * 4 + 'px')
  for (let i = 1; i < layers.length; i++) {
    assert.ok(+data.scale['z-' + layers[i]] > +data.scale['z-' + layers[i - 1]])
  }
})

test('themes are complete, uniquely named and the default ships in tokens.css', () => {
  const file = JSON.parse(readFileSync('themes.json', 'utf8'))
  assert.deepEqual(file, JSON.parse(JSON.stringify({ default: defaultTheme, themes })))
  assert.equal(new Set(themes.map((theme) => theme.name)).size, themes.length)
  for (const { name, dark, seeds } of themes) {
    assert.deepEqual(Object.keys(dark).sort(), Object.keys(data.light).sort(), name)
    // Presets are hand-tuned. A silent correction would mean the seed itself is wrong.
    assert.equal(dark.paper, seeds.paper, name)
    assert.equal(dark.ink, seeds.ink, name)
    assert.equal(dark['muted-foreground'], seeds.pencil, name)
    assert.equal(dark.border, seeds.border, name)
    assert.equal(dark['shadow-ink'], seeds.shadow, name)
    assert.equal(dark.primary, seeds.marker, name)
    assert.equal(dark.link, seeds.blue, name)
  }
  assert.deepEqual(data.dark, themes.find((theme) => theme.name === defaultTheme).dark)
  assert.match(themeCss(themes[1].dark), /^\.dark \{\n {2}--paper: #1d2f29;/)
})

test('custom themes reject bad input', () => {
  assert.throws(() => createDark({ paper: '#101418' }), /paper and marker/)
  assert.throws(() => createDark({ paper: 'red', marker: '#ffffff' }), /#rrggbb/)
  assert.throws(() => createDark({ paper: '#101418', marker: '#ffffff', '}body{': '#ffffff' }), /Unknown/)
})

test('any color choice still yields a readable theme', () => {
  let seed = 7
  const random = () => (seed = (seed * 48271) % 2147483647) / 2147483647
  const color = () => '#' + Math.floor(random() * 0xffffff).toString(16).padStart(6, '0')
  for (let i = 0; i < 300; i++) {
    const seeds = { paper: color(), marker: color() }
    for (const key of seedNames) if (random() < .3) seeds[key] = color()
    const theme = createDark(seeds)
    const label = JSON.stringify(seeds)
    for (const key of roles) aa(key + ' ' + label, theme[key], theme[key + '-foreground'])
    for (const surface of [theme.paper, theme.card]) {
      for (const key of ['ink', 'link', 'muted-foreground', 'red']) aa(key + ' ' + label, surface, theme[key])
      aa('shadow ' + label, surface, theme['shadow-ink'], 3)
    }
    for (const [key, value] of Object.entries(theme)) {
      if (key.startsWith('note-') && key !== 'note-ink') aa(key + ' ' + label, value, theme['note-ink'])
      if (key.startsWith('hl')) aa(key + ' ' + label, composite(value, theme.paper), theme.ink)
    }
    aa('tape ' + label, theme.tape, theme['accent-foreground'])
  }
})
