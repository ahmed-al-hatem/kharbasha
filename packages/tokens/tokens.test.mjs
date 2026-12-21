import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readFileSync } from 'node:fs'
import { composite, contrast } from './colors.mjs'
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

for (const mode of ['light', 'dark']) {
  const theme = data[mode]
  test(mode + ' semantic roles pass WCAG AA for ordinary text', () => {
    for (const key of roles) {
      const fg = theme[key + '-foreground']
      assert.match(theme[key], /^#[0-9a-f]{6}$/)
      assert.match(fg, /^#[0-9a-f]{6}$/)
      aa(key, theme[key], fg)
    }
    assert.equal(theme.foreground, theme['background-foreground'])
    for (const [key, value] of Object.entries(theme)) {
      if (key.startsWith('note-') || key.startsWith('hl') || key === 'tape') {
        aa(key, composite(value, theme.paper), theme.ink)
      }
    }
  })

  test(mode + ' focus, outlines and secondary text on paper surfaces', () => {
    for (const surface of [theme.paper, theme.card, theme.input]) {
      aa('ring', surface, theme.ring, 3)
      aa('outline', surface, theme.border, 3)
      aa('muted', surface, theme['muted-foreground'])
      aa('link', surface, theme.link)
    }
    for (const surface of ['accent', 'primary', 'error', 'warning', 'success', 'info']) {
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
