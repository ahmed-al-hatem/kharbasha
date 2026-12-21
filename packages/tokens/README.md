# Kharbasha tokens

Import `@kharbasha/tokens/tokens.css` after Tailwind v4. Import `@kharbasha/tokens/tokens.json` for tooling. Both come from `colors.mjs` and `scale.mjs`. Regenerate with `pnpm build` from this package and commit both files. Lint rejects drift. Type checking verifies the exported JSON contract and tests check semantic contrast, color aliases, layer order and spacing.

## Decisions for FR-001–007 and FR-053

- The baseline is the reference inventory of the [TwinDesk](https://github.com/InukaAsith/TwinDesk) landing page (kept in a private archive), including its second violet palette. The original shadow color becomes `--shadow-ink`. Use `--shadow-paper` for geometry. Aliases and computed properties carry a derived comment in CSS and a provenance list in JSON.
- Each semantic role has a foreground. The normal canvas uses background and foreground. Use ink text on note surfaces for success, error, warning and info. Light red and green on paper fail at 4.11 and 3.27 for normal text. Restrict those source hues to accents. The solid destructive pair shifts OKLCH lightness in 0.001 steps until the rounded sRGB value passes 4.5. The resulting white on #d4422b scores 4.55. Dark ink-colored text on #f05c43 scores 4.52.
- For dark mode, exchange paper and ink. Reflect neutral and note lightness around their midpoint. Lift raised paper by the measured separation between white and paper. Keep hue and reduce chroma in one-percent steps only for gamut. Keep alpha and halve ink lightness for the backdrop. The offset shadow takes the swapped light ink, lifted only until it reaches 3:1 on the canvas and cards. Flatten the primary marker on the theme canvas to stabilize contrast in nested cards. Other marker pairs are tested over paper only. Place the focus ring on a surrounding surface, never directly on a solid destructive fill.
- Four-pixel increments fill spacing gaps, preserving the measured optical values separately. The six layer ranks follow FR-005. The touch target comes from FR-153. The large control line height reuses the caption ratio. Scale values are global. Set the theme class on the document root and use a single global portal layer context.
- Override `--font-hand-ar` and `--font-text-ar` on the root to replace Marhey and Noto Sans Arabic. Load the chosen font files in the host. The Arabic leading token reuses the body ratio and requires visual verification with actual diacritics. Direction and language remain separate choices.

## Contrast report

Values are computed with full precision and rounded for display. The first two columns describe the paired background and foreground. Each pair meets 4.5 for normal text. A rendered page still needs review for overlap, transparency, focus and individual states.

| Surface | Foreground | Light | Dark |
| --- | --- | ---: | ---: |
| background | background-foreground | 14.42 | 14.42 |
| foreground | foreground-foreground | 14.42 | 14.42 |
| primary | primary-foreground | 11.98 | 11.63 |
| secondary | secondary-foreground | 15.04 | 13.67 |
| card | card-foreground | 15.04 | 13.67 |
| popover | popover-foreground | 15.04 | 13.67 |
| input | input-foreground | 15.04 | 13.67 |
| muted | muted-foreground | 5.31 | 6.44 |
| accent | accent-foreground | 13.35 | 13.05 |
| destructive | destructive-foreground | 4.55 | 4.52 |
| success | success-foreground | 12.85 | 12.19 |
| warning | warning-foreground | 13.35 | 13.05 |
| info | info-foreground | 12.06 | 11.59 |
| error | error-foreground | 11.22 | 11.22 |
| border | border-foreground | 14.42 | 14.42 |
| ring | ring-foreground | 5.66 | 4.76 |
| link | link-foreground | 5.66 | 4.76 |
| shadow-ink (non-text) | background / card | 7.64 / 7.84 | 3.12 / 3.00 |
