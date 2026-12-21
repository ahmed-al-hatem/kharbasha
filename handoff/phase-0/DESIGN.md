# TwinDesk landing page design guide

A notebook-style interface for explaining how a product works. Start with a short promise, show one action in a drawn scene, and put the next step within reach. Keep paragraphs and controls steady while the illustration tells the story.

This independent guide covers the [TwinDesk 3.2 landing page](https://twin-desk.vercel.app/). Sections 1–5 document the published interface. Sections 6–7 give recommendations for adapting it to another project.

## 1. Visual language

The background resembles squared paper. Dark brown ink ties the type, outlines, and shadows together. White cards hold information, pastel notes call attention to a detail, and translucent marker strokes emphasize individual words. The loose outlines come from asymmetric corners and SVG distortion.

The hero illustrates the product with a recognizable sequence. A pointer leaves one screen, a file travels with it, and the receiving device acknowledges the transfer. The nearby handwritten labels explain what changed.

## 2. Foundations

### Color and shape tokens

The following variables come from the deployed stylesheet. Eight-digit hex values include opacity. Preserve it so the paper grid can show through highlights.

```css
:root {
  --paper: #fcfaf5;
  --paper-2: #fff;
  --ink: #2a2620;
  --pencil: #6f6857;
  --faint: #d8d1c1;
  --blue: #2f5bd3;
  --red: #d9472f;
  --green: #2f9e5b;
  --hl: #ffde59bf;
  --hl-pink: #ff92ba99;
  --hl-green: #8ce296a6;
  --hl-orange: #ffb2669e;
  --hl-purple: #c4a0ff8c;
  --hl-cyan: #6ed6e68c;
  --hl-blue: #8cbeff80;
  --tape: #ffeca0b3;
  --note-yellow: #fff3a8;
  --note-pink: #ffd3e2;
  --note-blue: #d6e8ff;
  --note-green: #d7f5d9;
  --note-orange: #ffe2c4;
  --grid: #6ea0d214;
  --shadow: #2a2620cc;
  --hand: "Caveat", "Comic Sans MS", cursive;
  --text: "Shantell Sans Variable", "Comic Sans MS", system-ui, sans-serif;
  --mono: "JetBrains Mono", ui-monospace, Menlo, monospace;
  --ease: cubic-bezier(.2, .8, .2, 1);
  --wob: 255px 15px 225px 15px / 15px 225px 15px 255px;
}
```

### Typography

| Role | Family | Weight | Size / line height |
| --- | --- | --- | --- |
| Hero title | [Caveat](https://fonts.google.com/specimen/Caveat) | 700 | `clamp(56px, 7.4vw, 108px) / 0.92` |
| Hero at 980px and below | Caveat | 700 | `clamp(60px, 18.5vw, 96px) / 0.92` |
| Section title | Caveat | 700 | `clamp(38px, 5.2vw, 62px) / 1.05` |
| Body | [Shantell Sans Variable](https://fonts.google.com/specimen/Shantell+Sans) | 400 | `17px / 1.65` |
| Small text | Shantell Sans Variable | Inherited | `14px` |
| Inline code | [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) | 400 | `14.5px` |
| Keyboard shortcut | JetBrains Mono | 400 | `13px` |

The page serves local font files with swap behavior. The hero adds 0.5px letter spacing. Inline code uses a marker background. Keyboard shortcuts have a heavier bottom border to suggest a physical key.

### Paper and ink

This reusable CSS combines the observed grid, card shape, and keyboard focus treatment. Load the fonts separately.

```css
body {
  margin: 0;
  color: var(--ink);
  font: 17px/1.65 var(--text);
  background-color: var(--paper);
  background-image:
    linear-gradient(var(--grid) 1px, transparent 1px),
    linear-gradient(90deg, var(--grid) 1px, transparent 1px);
  background-size: 28px 28px;
}

.paper-card {
  padding: 20px 22px 22px;
  background: var(--paper-2);
  border: 2px solid var(--ink);
  border-radius: var(--wob);
  box-shadow: 3px 4px 0 var(--shadow);
}

:focus-visible {
  outline: 2.5px dashed var(--blue);
  outline-offset: 3px;
}
```

## 3. Layout and components

| Region | Wide layout | Responsive behavior |
| --- | --- | --- |
| Hero | Centered, 1280px maximum width. Copy and scene split 0.9fr / 1.1fr with a 24–56px column gap | At 980px and below, center the copy and stack the scene |
| Feature story | Steps and illustration split 1fr / 1.85fr with a 24–52px gap | At 900px and below, use one column with the stage above the steps |
| Setup steps | Four equal columns with 26px gaps | Two columns at 900px and below, one at 560px and below |
| Callout band | Yellow paper, 1060px maximum width, 24px vertical padding, −0.6° rotation | Wrap content and center the stacked actions on narrow screens |

### Interaction states

| Element | Rest | Hover |
| --- | --- | --- |
| Download action | White paper, 12px icon gap, 3px × 4px hard shadow | Move left 1px and up 3px, rotate −0.8°, increase shadow to 5px × 7px |
| Device pairing card | White paper, 4px × 5px shadow | Move left 1px and up 4px, rotate −0.8°, mix 45% yellow note with white, increase shadow to 6px × 9px |
| Inline link | Blue ink, visible underline | Wavy underline |

### Illustrations

The scene uses a 16:10 frame, a warm cream fill (`#fdf0d8`), a 2.5px ink border, and a hard offset shadow. Container-relative units scale strokes with the illustration. Main strokes use `max(1.5px, .3cqw)` and fine lines use `max(1px, .16cqw)`.

The inline SVG filter combines fractal noise with displacement. Its base frequency is 0.03, with two octaves, seed 3, and displacement scale 2.2. This produces subtle line variation while keeping the drawing consistent across renders.

## 4. Motion

| Event | Timing | Behavior |
| --- | --- | --- |
| Reveal on entry | 800ms opacity, 900ms transform | Start 34px lower, scaled to 98.5%, with an extra 1.6° of rotation. Settle at the component’s resting angle |
| Sibling sequence | 90ms per item | Restart the delay index after six items |
| Download hover | 150ms | Move the button and extend its shadow together |
| Pairing card hover | 180ms transform, 200ms fill | Lift and tint the paper |
| Drawing a stroke | 2.6s loop after 1s | Animate the SVG stroke offset |
| Pointer crossing | 5–6s loop | Coordinate the pointer across adjacent displays |
| File drag | 7s loop | Synchronize the file and pointer paths |
| Floating accent | 4s loop | Gently shift a small illustration |

The shared transition curve is `cubic-bezier(.2, .8, .2, 1)`. Repeating scene animations also use `ease-in-out`.

The page uses IntersectionObserver for one-time reveals and to pause offscreen scenes. Scroll and resize handlers schedule work with requestAnimationFrame. Story steps change the visible scene as they cross a viewport threshold. Reduced-motion styles disable scene animations and scroll snapping.

## 5. Frontend evidence

The delivered HTML contains the page content and inline SVG drawings. The JavaScript includes Vite build helpers, direct DOM updates, and dynamic imports for the simulator and studio. The main stylesheet defines custom properties, component classes, and 91 keyframe declarations.

No specific third-party UI kit or animation framework could be verified in the inspected landing-page assets. The [application web client](https://github.com/InukaAsith/TwinDesk/tree/main/web) is a separate interface. The production bundle alone cannot establish the complete development dependency list.

**Inspected assets** · [Stylesheet](https://twin-desk.vercel.app/assets/index-BA9XXn4W.css) · [Page interactions](https://twin-desk.vercel.app/assets/index-baig7bZO.js) · [Simulator](https://twin-desk.vercel.app/assets/sim-Mt4HkZu3.js)

Asset filenames may change after deployment. If a link expires, inspect the current landing page for its stylesheet and module URLs.

## 6. Recommended implementation for React

Use React, TypeScript, and Vite if starting a new React project. Keep the variables in a global stylesheet. Scope illustration selectors to their own components. Tailwind and Motion are optional.

| Component | Responsibility |
| --- | --- |
| `PaperCard` | Own the paper surface, border, and shadow. Use an anchor for navigation and a button for an action |
| `Marker` | Highlight a short phrase with a translucent stroke behind live text |
| `Scene` | Render the SVG layers inside a stable frame. Accept the active step and a paused state |
| `FeatureStory` | Keep the active step in one place. Let scrolling and explicit step selection update the same state |
| `DemoLoader` | Load interactive code near the viewport. Preserve the static explanation if loading fails |

### Example story

1. **Select** — Show a cursor picking up a file on the first screen.
2. **Move** — Keep the file attached to the cursor as it crosses the screen boundary.
3. **Confirm** — Leave the file visible on the second screen and show a completion label.

For reduced motion, show the completed transfer with a static arrow and a short caption. Keep explanatory text visible before JavaScript initializes. Avoid applying SVG distortion to text, focus rings, or interactive hit areas.

## 7. Review checklist

- [ ] At 360px and 1440px, the title wraps cleanly and the primary action stays easy to find.
- [ ] Check both sides of the 560px, 900px, and 980px breakpoints for clipped shadows and overlapping labels.
- [ ] Keyboard users can reach every action and change story steps without scrolling precisely.
- [ ] Verify text contrast on each actual surface, including translucent highlights. Pair status colors with labels or icons.
- [ ] At 200% zoom, annotations stay clear of body copy and controls.
- [ ] With reduced motion enabled, every feature still has a readable explanation and a meaningful static scene.
- [ ] Pause or stop controls are available for persistent nonessential motion.
- [ ] With JavaScript disabled or the simulator unavailable, core content and download links remain usable.
