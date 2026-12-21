# Test execution by source file

Vitest JSON, run from packages/ui in the review worktree. The package and docs sources match dev.

| Source | Passed |
|---|---:|
| [src/components/accordion.test.tsx](../../packages/ui/src/components/accordion.test.tsx) | 2 |
| [src/components/alert.test.tsx](../../packages/ui/src/components/alert.test.tsx) | 2 |
| [src/components/aspect-ratio.test.tsx](../../packages/ui/src/components/aspect-ratio.test.tsx) | 1 |
| [src/components/avatar.test.tsx](../../packages/ui/src/components/avatar.test.tsx) | 3 |
| [src/components/badge.test.tsx](../../packages/ui/src/components/badge.test.tsx) | 2 |
| [src/components/breadcrumb.test.tsx](../../packages/ui/src/components/breadcrumb.test.tsx) | 1 |
| [src/components/button-group.test.tsx](../../packages/ui/src/components/button-group.test.tsx) | 2 |
| [src/components/button.test.tsx](../../packages/ui/src/components/button.test.tsx) | 3 |
| [src/components/card.test.tsx](../../packages/ui/src/components/card.test.tsx) | 2 |
| [src/components/collapsible.test.tsx](../../packages/ui/src/components/collapsible.test.tsx) | 2 |
| [src/components/dialog.test.tsx](../../packages/ui/src/components/dialog.test.tsx) | 2 |
| [src/components/drawer.test.tsx](../../packages/ui/src/components/drawer.test.tsx) | 2 |
| [src/components/icon-button.test.tsx](../../packages/ui/src/components/icon-button.test.tsx) | 2 |
| [src/components/icon.test.tsx](../../packages/ui/src/components/icon.test.tsx) | 1 |
| [src/components/input-otp.test.tsx](../../packages/ui/src/components/input-otp.test.tsx) | 2 |
| [src/components/input.test.tsx](../../packages/ui/src/components/input.test.tsx) | 3 |
| [src/components/kbd.test.tsx](../../packages/ui/src/components/kbd.test.tsx) | 2 |
| [src/components/menubar.test.tsx](../../packages/ui/src/components/menubar.test.tsx) | 1 |
| [src/components/navigation-menu.test.tsx](../../packages/ui/src/components/navigation-menu.test.tsx) | 1 |
| [src/components/progress.test.tsx](../../packages/ui/src/components/progress.test.tsx) | 2 |
| [src/components/scroll-area.test.tsx](../../packages/ui/src/components/scroll-area.test.tsx) | 1 |
| [src/components/separator.test.tsx](../../packages/ui/src/components/separator.test.tsx) | 2 |
| [src/components/sidebar.test.tsx](../../packages/ui/src/components/sidebar.test.tsx) | 2 |
| [src/components/table.test.tsx](../../packages/ui/src/components/table.test.tsx) | 2 |
| [src/components/tabs.test.tsx](../../packages/ui/src/components/tabs.test.tsx) | 2 |
| [src/components/toast.test.tsx](../../packages/ui/src/components/toast.test.tsx) | 3 |
| [src/components/toggle-group.test.tsx](../../packages/ui/src/components/toggle-group.test.tsx) | 2 |
| [src/components/tooltip.test.tsx](../../packages/ui/src/components/tooltip.test.tsx) | 2 |
| [src/components/typography.test.tsx](../../packages/ui/src/components/typography.test.tsx) | 2 |
| [src/lib/form.test.tsx](../../packages/ui/src/lib/form.test.tsx) | 1 |
| [src/lib/locale.test.tsx](../../packages/ui/src/lib/locale.test.tsx) | 2 |
| [src/lib/utils.test.ts](../../packages/ui/src/lib/utils.test.ts) | 1 |
| [src/providers/providers.test.tsx](../../packages/ui/src/providers/providers.test.tsx) | 7 |
| [src/providers/ssr.test.tsx](../../packages/ui/src/providers/ssr.test.tsx) | 1 |
| UI subtotal | 68 |
| packages/tokens/tokens.test.mjs | 7 |
| packages/cli/cli.test.mjs | 7 |
| apps/docs/tests/site.test.mjs | 1 |
| Total | 83 |

## Passing Vitest assertions

### src/components/accordion.test.tsx

- supports keyboard disclosure and accessible expanded state
- waits for controlled changes

### src/components/alert.test.tsx

- uses polite announcements unless urgent
- keeps the tab stop on an action

### src/components/aspect-ratio.test.tsx

- applies the notebook frame ratio and allows focusable content

### src/components/avatar.test.tsx

- keeps Arabic initials readable, passes the ref and does not add a tab stop
- resolves the image load event with the correct content
- resolves the image error event with the correct content

### src/components/badge.test.tsx

- offers text and color for each status without adding a tab stop
- preserves native attributes on an alternative element

### src/components/breadcrumb.test.tsx

- keeps the current page outside tab order and mirrors the trail in Arabic

### src/components/button-group.test.tsx

- keeps independent actions in DOM tab order in RTL
- allows a vertical slotted container

### src/components/button.test.tsx

- preserves native keyboard activation, class overrides, and ref
- prevents double submission during loading and exposes a localized label
- slots a real anchor and preserves its ref, classes and disabled semantics

### src/components/card.test.tsx

- renders noninteractive paper with a caller-selected heading level
- allows a native action to own keyboard and disabled behavior

### src/components/collapsible.test.tsx

- supports keyboard disclosure and accessible expanded state
- waits for controlled changes

### src/components/dialog.test.tsx

- opens from a slotted trigger, names the dialog and restores focus on Escape
- requests controlled opening without changing its own value

### src/components/drawer.test.tsx

- keeps a visible keyboard alternative to swipe dismissal
- allows downward dismissal only from the handle

### src/components/icon-button.test.tsx

- keeps an accessible name, mirrors directional icons and blocks reactivation
- slots links without nesting interactive elements

### src/components/icon.test.tsx

- mirrors only directional glyphs and preserves an Arabic accessible name

### src/components/input-otp.test.tsx

- accepts mixed digit sets and pasted codes in a single RTL tab stop, then resets
- retains controlled values and protects busy entries

### src/components/input.test.tsx

- supports native forms, refs, keyboard input, accessible labels and reset
- supports controlled values, native events, and invalid state
- keeps loading values focusable and immutable and skips disabled controls

### src/components/kbd.test.tsx

- isolates multi-key shortcuts from Arabic prose
- allows native labels, direction and styling overrides

### src/components/menubar.test.tsx

- supports roving focus, typeahead, disabled items and Escape

### src/components/navigation-menu.test.tsx

- indicates the current page and opens a submenu from the keyboard

### src/components/progress.test.tsx

- names progress and supplies a logical fill for custom ranges
- exposes an unknown amount without an invented value

### src/components/scroll-area.test.tsx

- gives the scrolling viewport a name and keyboard focus

### src/components/separator.test.tsx

- defaults to a decorative horizontal rule
- exposes meaningful vertical rules without a tab stop

### src/components/sidebar.test.tsx

- collapses on mobile, supports keyboard navigation and links its content
- allows a parent to control visibility

### src/components/table.test.tsx

- exposes native header relationships and a keyboard scroll region
- respects overrides and native props

### src/components/tabs.test.tsx

- moves in RTL order, skips disabled triggers and labels the active panel
- waits for controlled selection in manual activation mode

### src/components/toast.test.tsx

- announces a polite status and supports F8, Tab and Enter
- lets a controlled RTL host handle Escape, close and urgent announcements
- marks a pending notification busy and lets users dismiss it

### src/components/toggle-group.test.tsx

- navigates in RTL and preserves native reset and form submission
- retains the controlled selection until the owner updates

### src/components/tooltip.test.tsx

- describes a focused trigger and dismisses with Escape
- respects controlled visibility

### src/components/typography.test.tsx

- keeps heading structure when size changes
- retains link semantics through Slot

### src/lib/form.test.tsx

- retains the name, connects errors, transforms values and restores defaults

### src/lib/locale.test.tsx

- translates built-in toast text, including regional Arabic, and lets applications override it
- handles different number systems, UTC defaults, and explicit zones

### src/lib/utils.test.ts

- merges paper sizing and typography independently of ink

### src/providers/providers.test.tsx

- applies dark before hydration and retains it when mounted
- applies light before hydration and retains it when mounted
- applies system before hydration and retains it when mounted
- applies invalid before hydration and retains it when mounted
- follows system changes, persists explicit overrides, and tracks other tabs
- can switch when storage is blocked
- keeps Radix and the document in sync and restores the original direction

### src/providers/ssr.test.tsx

- renders without browser globals and leaves the first resolved theme to the browser
