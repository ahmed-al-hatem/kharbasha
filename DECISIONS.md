# Kharbasha · Decision record

Scope approved 21 December 2026. Build the 12 direct and 16 partial designs including missing states. Defer the 26 absent items. Arabic fonts remain configurable. Dark mode, accessible colors and kit-level documentation compositions approved. No package publication.

## Recorded constraints

1. **Identity.** Kharbasha (خربشة) follows the owner’s selection. Use Kharbasha on the site and `kharbasha` for the repository, npm package and CLI. The unscoped npm lookup returned 404. This is no reservation or trademark clearance. Keep the project private during review.
2. **Evidence.** DESIGN.md is the supplied baseline. The current page adds a second root palette with violet ink, violet highlight and purple paper. See INVENTORY.md and EVIDENCE.md. The app client and simulated operating systems are separate from the site controls. A drawn control supplies no keyboard or validation behavior.
3. **Priority.** The detailed rows control counts. Complete P0 including examples and types before P1. Test P0 from the first component as explicitly requested. The P1 test requirements then extend and audit coverage. Pin the specified React 19 stack over optional suggestions in the reference. Preserve semantic HTML and Radix behavior where available.
4. **Scope.** FR-182 covers Drawer gestures here. Carousel belongs to FR-302 and stays deferred. The explicit phase 4 request covers a minimal Markdown index at /llms.txt generated from existing docs. The full FR-320 pipeline and FR-303 Blocks remain out of scope. Keep a placeholder only. Use the P1 basic Table for props. Include Remix in CLI smoke tests even though only Next.js and Vite need installation guides.
5. **Git.** Use dev for integration and a worktree per topic. Keep main at the initial README until phase 5 passes. PRs target dev. Use feat/, fix/, chore/, refactor/ or wip/ and matching conventional commit types. Check in each component separately with tests, examples and progress.

## Proposed visual decisions

6. **Missing components and states** (FR-030, FR-060–072, FR-100–135, FR-160). Defer absent designs. If delegated, use the closest source control in GAPS.md. Record each inferred token with `/* derived */`, its source, transformation and affected roles. Keep JSON valid using provenance metadata. Never insert raw values into component files.
7. **Light colors** (FR-001, FR-002, FR-053). Red on paper measures 4.11 and green 3.27. White on red measures 4.29 and white on green 3.41. Preserve source colors for decoration. Prefer ink labels on pink and green notes. If a solid action is required, reduce the source OKLCH lightness until white meets 4.5, reducing chroma only for gamut. Recheck after rounding. Keep the blue ring against paper. The faint line is decorative only. See CONTRAST.md.
8. **Dark mode** (FR-010–012). The page declares light only. Begin with ink for the canvas and paper for text. Invert the relative lightness order of the original paper layers, retain hue, and reduce chroma to fit sRGB. Recompose translucent markers on the new canvas. Move text lightness the smallest distance needed to pass 4.5 and essential non-text elements to pass 3. Check every semantic pair and state in both themes before freezing. Retain hard shadow geometry and use an outline where the shadow disappears. All new values are derived.
9. **Arabic** (FR-003, FR-043). The deployed font subsets omit Arabic. Trial [Marhey](https://fonts.google.com/specimen/Marhey) for titles and [Noto Sans Arabic](https://fonts.google.com/specimen/Noto+Sans+Arabic) for reading. Keep JetBrains Mono for Latin code. Test joined forms, diacritics, numerals, mixed-direction labels and two-line buttons. Adjust Arabic line boxes from measured glyph extents. Mirror directional icons, preserve brand marks and isolate code direction.
10. **Geometry** (FR-004–006). Keep the requested four-pixel scale for new spacing. Retain measured exceptions such as the 26px step gap as named reference tokens. Preserve thin strokes and asymmetrical corners. Derive the six z-index ranks from the specified ordering. Raise mobile hit areas to the FR-153 minimum with transparent padding around smaller artwork.
11. **Motion and forms.** Follow reduced motion preferences and replace long decorative loops with static outcomes where necessary. Preserve native semantics and prevent invalid Slot nesting, including void inputs. Use Radix for interactive primitives and document composition for missing primitives such as Calendar and Command before implementation.
12. **FR-194 versus mandatory tokens.** Proposed interpretation of CSS variables off is build-time resolution from the same tokens into generated theme utilities with light and dark selectors. Keep component source token-only in both modes. Document Tailwind v4 theme variables required by the compiler. Confirm before committing to CLI behavior.

## Approved scope update

The owner selected Kharbasha and approved dark derivation, replaceable Arabic fonts, AA adjustments and kit-level documentation compositions. Missing references are deferred even where the original brief names them. This excludes Field, Command and standalone Toggle. Use native input semantics for validation and compose search from Input and Dialog. Retain the Toggle Group item as a compound part only. Drawer gestures apply within this release. The app remains private.

The token package lists computed color pairs and derivations. Adjust the Arabic font properties on the document root and swap the imports in the fonts entry. Components reference the stacks indirectly. Use the primary marker composited on paper for repeatable control fills. The illustrative grid and alpha strokes remain available for decorative use.

P0 controls use the closest paper shape in INVENTORY.md. Avatar sizes are derived from spacing steps 9, 11 and 14. Toast uses the mini shape with steps 3, 4 and 6, capped at dialog width. Loading uses text and aria-busy while Spinner is deferred. Expose variants and sizes on the visible surface of portals. Retain the Radix root for state management and use native form attributes for Input.

## Documentation and release review

- FR-134 is deferred. Compose the shortcut with Dialog and Input. Search titles immediately and fetch a static index of the guides and component Markdown on first open. Enter selects the first match. Keep the guides in MDX and share API Markdown with the plain-text index.
- FR-153 expands small controls on coarse pointers using the existing minimum target token. The docs header, rail and spacing use multiples of the source scale. The logo and smile are original pen illustrations. The English hero retains its measured line height in RTL. Keep progress counts and code LTR. Switching direction mirrors layout independently of copy language.
- FR-194 resolves semantic paints for the optional static mode. Retain structural variables for layout and typography. Ship the private CLI via local pack until publication is explicitly requested.

## Handover review decisions · 21 December 2026

Recorded after the independent review in [REVIEW.md](REVIEW.md). The owner approved the fix plan on 21 December 2026.

13. **P0 before P1 (rule 5).** The approved deferral of 26 absent designs included nine P0 components. The owner approved building them now: Textarea and Label (FR-061), Checkbox, Radio Group and Switch (FR-062), Select (FR-063), Dropdown Menu (FR-068), Skeleton and Spinner (FR-072). They have no direct reference. Each derives its shape from the closest paper control in INVENTORY.md: Input for fields, Card mini corners for panels, the Menubar panel for menus. Every derivation stays token-only.
14. **Design deviations recorded, not reverted.** The landing heading uses a yellow marker stroke where DESIGN.md has the red marker underline. The task card, pen logo and smile sticker on the landing page are original illustrations by the previous agent. They remain until the owner asks otherwise.
15. **Shadow direction in RTL.** Offset shadows keep a fixed light source (positive x offset) in both directions. Mirroring is not applied. The owner confirmed this choice; it is final.
16. **One CSS class prefix.** Component classes use `kh-` only. The former `kb-` classes (button, badge, card, input, separator) were renamed.
17. **License.** MIT, chosen by the owner on 21 December 2026. `LICENSE` sits at the root and in `packages/cli` so the npm package carries it. Bundled fonts keep the SIL Open Font License 1.1.
18. **Handoff archive.** On 21 December 2026 the owner moved `handoff/` (previous agent's reports, phase-zero files, screenshots and the 21-branch worktree bundle) to the private repository `ahmed-al-hatem/kharbasha-handoff-archive`, verified file by file with SHA-256, then deleted it here. History was not rewritten: the folder remains in commit `f4dfbb6`. It holds no secrets (gitleaks).
