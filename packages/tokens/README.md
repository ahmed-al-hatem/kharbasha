# Kharbasha tokens

Import `@kharbasha/tokens/tokens.css` after Tailwind v4. Import `@kharbasha/tokens/tokens.json` for tooling. Both come from `colors.mjs`, `themes.mjs` and `scale.mjs`. Regenerate with `pnpm build` from this package and commit both files. Lint rejects drift. Type checking verifies the exported JSON contract and tests check semantic contrast, color aliases, layer order and spacing.

## Decisions for FR-001–007 and FR-053

- The baseline is the reference inventory of the [TwinDesk](https://github.com/InukaAsith/TwinDesk) landing page (kept in a private archive), including its second violet palette. The original shadow color becomes `--shadow-ink`. Use `--shadow-paper` for geometry. Aliases and computed properties carry a derived comment in CSS and a provenance list in JSON.
- Each semantic role has a foreground. The normal canvas uses background and foreground. Use ink text on note surfaces for success, error, warning and info. Light red and green on paper fail at 4.11 and 3.27 for normal text. Restrict those source hues to accents. The solid destructive pair shifts OKLCH lightness in 0.001 steps until the rounded sRGB value passes 4.5. The resulting white on #d4422b scores 4.55. Dark ink-colored text on #f05c43 scores 4.52.
- Dark mode comes from `themes.mjs`. Each theme lists hand-picked seeds and `createDark` fills the rest. Only `paper` (the canvas) and `marker` are required. Text, links and outlines are lifted to 4.5:1 and the offset shadow to 3:1 on the canvas and cards. The canvas lightness is capped so that is always possible. Marker, tape and accent fills stay bright and carry dark ink. Use `note-ink` on `note-*` fills and `ink` on the translucent `hl-*` washes.
- In light mode the blue focus ring reaches 3:1 on every tinted surface. In dark mode, content on those surfaces uses their own text color. See `surface.css` in `packages/ui`.
- `themes.json` lists every theme for tooling. Import `themes`, `createDark` and `themeCss` from `@kharbasha/tokens/themes` in code.
- Four-pixel increments fill spacing gaps, preserving the measured optical values separately. The six layer ranks follow FR-005. The touch target comes from FR-153. The large control line height reuses the caption ratio. Scale values are global. Set the theme class on the document root and use a single global portal layer context.
- Override `--font-hand-ar` and `--font-text-ar` on the root to replace Marhey and Noto Sans Arabic. Load the chosen font files in the host. The Arabic leading token reuses the body ratio and requires visual verification with actual diacritics. Direction and language remain separate choices.

## Contrast report

Values are computed with full precision and rounded for display. Each column is one theme. Each pair meets 4.5 for normal text. A rendered page still needs review for overlap, transparency, focus and individual states.

| Surface | Foreground | Light | Midnight ink | Chalkboard | Charcoal and stickies | Mulberry ink |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| background | background-foreground | 14.42 | 14.17 | 12.78 | 14.92 | 14.24 |
| foreground | foreground-foreground | 14.42 | 14.17 | 12.78 | 14.92 | 14.24 |
| primary | primary-foreground | 11.98 | 11.61 | 10.53 | 12.83 | 10.94 |
| secondary | secondary-foreground | 15.04 | 12.25 | 10.84 | 13.06 | 12.33 |
| card | card-foreground | 15.04 | 12.25 | 10.84 | 13.06 | 12.33 |
| popover | popover-foreground | 15.04 | 12.25 | 10.84 | 13.06 | 12.33 |
| input | input-foreground | 15.04 | 12.25 | 10.84 | 13.06 | 12.33 |
| muted | muted-foreground | 5.31 | 7.24 | 7.10 | 6.87 | 7.15 |
| accent | accent-foreground | 13.35 | 12.82 | 11.55 | 15.09 | 9.95 |
| destructive | destructive-foreground | 4.55 | 7.07 | 6.94 | 7.40 | 7.29 |
| success | success-foreground | 12.85 | 8.35 | 7.05 | 14.53 | 8.02 |
| warning | warning-foreground | 13.35 | 7.05 | 7.05 | 15.09 | 6.95 |
| info | info-foreground | 12.06 | 8.45 | 8.30 | 13.64 | 8.53 |
| error | error-foreground | 11.22 | 9.73 | 9.14 | 12.68 | 8.91 |
| border | border-foreground | 14.42 | 9.21 | 9.05 | 9.00 | 9.19 |
| ring | ring-foreground | 5.66 | 7.53 | 8.14 | 8.18 | 8.14 |
| link | link-foreground | 5.66 | 7.53 | 8.14 | 8.18 | 8.14 |
| shadow-ink (non-text) | background / card | 7.67 / 7.86 | 3.63 / 3.14 | 3.82 / 3.24 | 3.63 / 3.18 | 3.81 / 3.30 |
