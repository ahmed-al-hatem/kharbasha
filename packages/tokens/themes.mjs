import { createDark } from './colors.mjs'

export { createDark, seedNames, contrast, composite } from './colors.mjs'

/**
 * Dark themes. Every theme shares the paper light mode. Seeds are the hand-picked
 * colors, and createDark fills and checks the rest. The first theme is the default.
 */
export const presets = [
  {
    name: 'midnight', label: 'Midnight ink', labelAr: 'حبر الليل',
    dark: {
      paper: '#1a2036', card: '#232b47', ink: '#eef0fa', pencil: '#a3add0', border: '#b9c3e6',
      faint: '#404b73', shadow: '#6675b0', marker: '#ffd75e', note: '#ffe48a', blue: '#8fb0ff', red: '#ff8b78',
      'note-yellow': '#70480f', 'note-pink': '#54304a', 'note-blue': '#2b437a', 'note-green': '#1f4d48',
      'note-orange': '#73402a', 'note-purple': '#463a78',
    },
  },
  {
    name: 'chalkboard', label: 'Chalkboard', labelAr: 'السبورة',
    dark: {
      paper: '#1d2f29', card: '#263b34', ink: '#f3f5ea', pencil: '#a9bdaf', border: '#c5d3c4',
      faint: '#446056', shadow: '#6d8c7d', marker: '#ffdc6b', note: '#ffe894', blue: '#8ecbff', red: '#ff9c86',
      'note-yellow': '#74490f', 'note-pink': '#5b3840', 'note-blue': '#264c63', 'note-green': '#2c5c3d',
      'note-orange': '#75452f', 'note-purple': '#4a4470',
    },
  },
  {
    name: 'charcoal', label: 'Charcoal and stickies', labelAr: 'فحم وملصقات',
    dark: {
      paper: '#1c1c1f', card: '#27272b', ink: '#f1f0ed', pencil: '#a5a4aa', border: '#bdbcc0',
      faint: '#47474e', shadow: '#73737e', marker: '#ffde59', note: '#fff3a8', blue: '#8db4ff', red: '#ff8a73',
      'note-yellow': '#fff3a8', 'note-pink': '#ffd3e2', 'note-blue': '#d6e8ff', 'note-green': '#d7f5d9',
      'note-orange': '#ffe2c4', 'note-purple': '#e6dcff',
    },
  },
  {
    name: 'mulberry', label: 'Mulberry ink', labelAr: 'حبر التوت',
    dark: {
      paper: '#271d33', card: '#332743', ink: '#f6effa', pencil: '#b9a6c9', border: '#d0bde0',
      faint: '#584669', shadow: '#8b71a3', marker: '#ffcf5c', note: '#ffb8d2', blue: '#a9b4ff', red: '#ff8f8a',
      'note-yellow': '#784611', 'note-pink': '#662f52', 'note-blue': '#3a3f7d', 'note-green': '#275047',
      'note-orange': '#7a3f2c', 'note-purple': '#51398a',
    },
  },
]
export const defaultTheme = presets[0].name
export const themes = presets.map(({ name, label, labelAr, dark }) => ({
  name, label, labelAr, seeds: dark, dark: createDark(dark),
}))

/** CSS that overrides the dark colors. Import it after tokens.css. */
export function themeCss(dark, selector = '.dark') {
  return [
    selector + ' {',
    ...Object.entries(dark).map(([name, value]) => '  --' + name + ': ' + value + ';'),
    '}', '',
  ].join('\n')
}
