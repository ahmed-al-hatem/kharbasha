import { writeFileSync, readFileSync } from 'node:fs'
import { light, sourceNames } from './colors.mjs'
import { defaultTheme, themes } from './themes.mjs'
import { scale, derived } from './scale.mjs'

const { dark } = themes.find((theme) => theme.name === defaultTheme)
const data = {
  light, dark, scale,
  derived: {
    light: Object.keys(light).filter((name) => !sourceNames.includes(name)),
    dark: Object.keys(dark),
    scale: derived,
  },
}
const declarations = (group) => Object.entries(data[group]).map(([name, value]) =>
  '  --' + name + ': ' + value + ';' + (data.derived[group].includes(name) ? ' /* derived */' : ''),
).join('\n')

// Preserve standard Tailwind names, aliasing nonstandard variables into its namespaces.
const utilities = Object.keys(light).map((name) => '  --color-' + name + ': var(--' + name + ');')
for (const [name, value] of Object.entries(scale)) {
  const key = /^(space-|optical-|icon-|touch-|dialog-|hero-|grid-|stroke|focus-|lift-|shift-|reveal-)/.test(name)
    ? 'spacing-' + name : name
  // Tailwind must resolve breakpoints at build time. Keep root variables for plain CSS.
  utilities.push('  --' + key + ': ' + (key === name ? value : 'var(--' + name + ')') +
    ";" + (derived.includes(name) ? ' /* derived */' : ''))
}
const css = [
  '/* Generated from colors.mjs and scale.mjs. Edit the sources. */',
  ':root {', '  color-scheme: light;', declarations('light'), declarations('scale'), '}', '',
  '.dark {', '  color-scheme: dark;', declarations('dark'), '}', '',
  '@custom-variant dark (&:where(.dark, .dark *));', '',
  '@theme inline {', ...utilities, '}', '',
].join('\n')

for (const [path, body] of [['tokens.css', css], ['tokens.json', JSON.stringify(data, null, 2) + '\n'],
  ['themes.json', JSON.stringify({ default: defaultTheme, themes }, null, 2) + '\n']]) {
  if (process.argv.includes('--check')) {
    if (readFileSync(path, 'utf8') !== body) throw new Error('Stale ' + path + '. Run pnpm build.')
  } else writeFileSync(path, body)
}
