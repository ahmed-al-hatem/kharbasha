const font = {
  'font-hand-ar': '"Marhey"',
  'font-text-ar': '"Noto Sans Arabic"',
  'font-hand': '"Caveat", var(--font-hand-ar), "Comic Sans MS", cursive',
  'font-text': '"Shantell Sans Variable", "Shantell Sans", var(--font-text-ar), system-ui, sans-serif',
  'font-mono': '"JetBrains Mono", var(--font-text-ar), ui-monospace, monospace',
  'font-weight-normal': '400', 'font-weight-medium': '500',
  'font-weight-semibold': '600', 'font-weight-bold': '700',
  'tracking-hero': '0.5px', 'tracking-stamp': '0.06em',
  'leading-body': '1.65', 'leading-tight': '1.2', 'leading-dialog': '1.55',
  'leading-title': '1.05', 'leading-normal': '1.5', 'leading-ar': '1.65',
}

const sizes = {
  xs: ['12px', '1'], chip: ['13px', '1'], sm: ['14px', '1.65'],
  code: ['14.5px', 'normal'], mini: ['15px', '1.5'], dialog: ['16px', '1.55'],
  base: ['17px', '1.65'], lg: ['18px', '1.2'], xl: ['22px', '1.2'], '2xl': ['30px', '1'],
  lead: ['clamp(17px, 1.7vw, 21px)', '1.55'],
  step: ['clamp(22px, 2.3vw, 30px)', '1.22'],
  chapter: ['clamp(38px, 5.2vw, 62px)', '1.05'],
  hero: ['clamp(56px, 7.4vw, 108px)', '.92'],
  'hero-compact': ['clamp(60px, 18.5vw, 96px)', '.92'],
}
for (const [name, [size, height]] of Object.entries(sizes)) {
  font['text-' + name] = size
  font['text-' + name + '--line-height'] = height
}

const shape = {
  'radius-paper': '255px 15px 225px 15px / 15px 225px 15px 255px',
  'radius-scene': '16px 8px 18px / 8px 18px 8px 16px',
  'radius-mini': '14px 6px 16px 5px', 'radius-sm': '4px', 'radius-md': '8px',
  'radius-lg': '12px', 'radius-full': '999px', 'radius-circle': '50%',
  stroke: '2px', 'stroke-thin': '1.5px', 'stroke-bold': '3px',
  'focus-width': '2.5px', 'focus-offset': '3px',
  'grid-size': '28px', 'grid-stroke': '1px',
  'icon-sm': '18px', 'icon-md': '26px', 'icon-lg': '30px',
  'touch-target': '44px', 'dialog-width': '560px', 'hero-width': '1280px',
  'shadow-pressed': '1px 1px 0 var(--shadow-ink)',
  'shadow-small': '2px 3px 0 var(--shadow-ink)',
  'shadow-paper': '3px 4px 0 var(--shadow-ink)',
  'shadow-card': '4px 5px 0 var(--shadow-ink)',
  'shadow-dialog': '5px 6px 0 var(--shadow-ink)',
  'shadow-hover': '5px 7px 0 var(--shadow-ink)',
  'shadow-card-hover': '6px 9px 0 var(--shadow-ink)',
  'shadow-scene': '6px 7px 0 var(--shadow-ink)',
}

const motion = {
  'ease-paper': 'cubic-bezier(.2, .8, .2, 1)', 'ease-loop': 'ease-in-out',
  'duration-fast': '150ms', 'duration-normal': '180ms', 'duration-fill': '200ms',
  'duration-slow': '350ms', 'duration-step': '450ms', 'duration-fade': '800ms',
  'duration-reveal': '900ms', 'duration-stagger': '90ms', 'duration-float': '4s',
  'duration-stroke': '2.6s', 'duration-drag': '7s',
  'tilt-hover': '-0.8deg', 'lift-hover': '-3px', 'lift-card': '-4px',
  'shift-hover': '-1px', 'shift-pressed': '2px', 'reveal-distance': '34px',
}

export const scale = { ...font, ...shape, ...motion, spacing: '4px' }
export const derived = ['font-hand-ar', 'font-text-ar', 'font-hand', 'font-text', 'font-mono',
  'leading-ar', 'text-lg--line-height', 'touch-target']

for (let i = 1; i <= 16; i++) {
  scale['space-' + i] = i * 4 + 'px'
  if (![1, 2, 3, 4, 5, 6, 7, 9, 10, 12, 14].includes(i)) derived.push('space-' + i)
}
for (const n of [6, 10, 13, 14, 18, 22, 26]) scale['optical-' + n] = n + 'px'
export const layers = ['dropdown', 'sticky', 'overlay', 'modal', 'popover', 'toast']
layers.forEach((layer, index) => {
  scale['z-' + layer] = String(index + 1)
  derived.push('z-' + layer)
})
const widths = [400, 420, 480, 540, 560, 600, 700, 760, 800, 820, 860, 900, 980, 1000, 1080, 1100, 1200]
for (const n of widths) scale['breakpoint-paper-' + n] = n + 'px'
