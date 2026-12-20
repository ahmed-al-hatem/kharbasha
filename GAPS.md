# Kharbasha · Visual coverage and decisions

**Phase 0 · Direct and partial approved, absent deferred.** This is a visual audit of the [TwinDesk landing page](https://twin-desk.vercel.app/) and its [main stylesheet](https://twin-desk.vercel.app/assets/index-BA9XXn4W.css), cross-checked against [DESIGN.md](DESIGN.md) and [the specification](ui-kit-requirements.md). It excludes the separate simulator, native clients and their internal controls.

## What the reference covers

| Scope | Direct | Partial | Absent | Named components |
| --- | ---: | ---: | ---: | ---: |
| P0 · FR-060–072 | 4 | 6 | 9 | 19 |
| P1 · FR-100–135 | 8 | 10 | 16 | 34 |
| P1 · FR-160 | 0 | 0 | 1 | 1 |
| **Total** | **12** | **16** | **26** | **54** |

**Direct** means a matching visual pattern exists on the page. **Partial** means a related motif, illustration, or incomplete pattern gives only part of the answer. **Absent** means no usable example of the component was identified. All three categories still require implementation and testing. The counts treat each named component as one item, including compound controls. File Upload and Dropzone form one item. The P2 Carousel is outside this count.

The page includes 23 buttons, one native dialog, four tables and 48 disclosure elements. Its only form belongs to the dialog. It has no native input, textarea, select or label elements in the initial HTML. In particular, the illustrated phone's number field is a span. Screen mockups can suggest shapes, but their miniature dimensions and visual states cannot define the public controls.

## P0 · Design before implementation

The last column is a proposal for owner approval. No variant, size or new state in that column is a confirmed design token.

| ID | Component | Evidence | Missing design or proposed completion |
| --- | --- | --- | --- |
| FR-060 | Button | Direct · download action, try buttons, ghost link | Keep the ink edge and pressed shadow. Define size combinations, destructive intent, busy and disabled states. |
| FR-061 | Input | Partial · illustrated .input | Use the white paper surface, legible placeholder and focus outline. Define error and read-only states. |
| FR-061 | Textarea | Absent | Extend Input with multiline leading and a visible resize affordance where allowed. |
| FR-061 | Label | Absent | Use the body face with medium emphasis and a textual required cue. |
| FR-062 | Checkbox | Absent | Use a small paper square with distinct check and mixed marks. |
| FR-062 | Radio Group | Absent | Use circular ink outlines and a filled center on selection. |
| FR-062 | Switch | Absent | Use a contrasting thumb and visible travel toward inline end when on. |
| FR-063 | Select | Absent | Combine the Input surface, disclosure chevron, paper list and checked option. |
| FR-064 | Card | Direct · pairing cards, download cards, notes | Separate static and actionable cards. Reserve the hover lift for actionable cards. |
| FR-065 | Badge | Direct · version chip, latest and new labels | Define status variants with tested text pairs. Keep small text readable on red. |
| FR-065 | Avatar | Partial · illustrated .av initials and portrait | Specify image crop, fallback initials, missing-image and loading behavior. |
| FR-066 | Separator | Partial · dashed table rules | Define decorative and meaningful horizontal and vertical separators. |
| FR-067 | Dialog | Direct · .apk-note and .apk-card | Retain the paper panel and note inset. Define exit, keyboard focus, overflow and action layouts. |
| FR-068 | Dropdown Menu | Absent | Build a paper menu with highlighted active row, checked item, separator and directional submenu cue. |
| FR-069 | Tooltip | Partial · device hotspots reveal captions on hover and keyboard focus | Supply an opaque surface for general backgrounds, placement variants and dismiss behavior. |
| FR-070 | Tabs | Partial · illustrated .seg and .tabbar | Distinguish the selected tab from keyboard focus. Define overflow and vertical orientation. |
| FR-071 | Toast | Partial · status note and illustrated .toast | Specify stack, dismissal, action, severity and announcement priority. |
| FR-072 | Skeleton | Absent | Reserve the final content geometry with muted paper. Include a static treatment. |
| FR-072 | Spinner | Absent | Use an ink arc with a readable busy label and a still alternative. |

## P1 · Record now, implement after P0 verification

| ID | Component | Evidence | Missing design or proposed completion |
| --- | --- | --- | --- |
| FR-100 | Combobox | Absent | Compose a searchable paper list with loading, empty and selected rows. Keep multi-select optional. |
| FR-101 | Slider | Absent | Use a ruled track, visible fill, ink thumb and keyboard focus. |
| FR-102 | Toggle | Absent | Mark pressed state with both fill and a compressed shadow. |
| FR-102 | Toggle Group | Partial · illustrated .seg | Extend the segmented motif to single and multiple selection. |
| FR-103 | Input OTP | Partial · six illustrated code cells | Define caret, paste, invalid grouping and bidirectional digit order. |
| FR-104 | Calendar | Absent | Use a compact table with separate today, selected, focused and unavailable states. |
| FR-104 | Date Picker | Absent | Combine the date trigger, localized value, calendar and clear action. |
| FR-104 | Date Range Picker | Absent | Use marker fill across the interval with distinct start and end cells. |
| FR-105 | Button Group | Partial · .try-buttons and gallery actions | Define connected edges, spacing and group orientation. |
| FR-105 | Icon Button | Direct · round gallery arrows and dialog close | Give icon-only actions accessible names, touch areas, and mirrored directional glyphs. |
| FR-106 | File Upload / Dropzone | Absent · transfer animation demonstrates a result | Add drag-over, paste, preview, removal, failure and retry states. |
| FR-110 | Table | Direct · .what and .apps-t | Retain dashed rules and captions, correct low-contrast cells and provide logical alignment. |
| FR-111 | Alert | Partial · .apk-box and colored callout bands | Add severity icon, title, description and optional action. |
| FR-112 | Progress | Direct · page scroll bar | Provide labeled task progress and an indeterminate alternative. The page bar is decorative. |
| FR-113 | Typography | Direct · headings, body, highlights and code | Define semantic mappings and Arabic metrics with wrapping examples. |
| FR-113 | Kbd | Direct · keycap with heavier lower edge | Define shortcut sequences and mixed-script isolation. |
| FR-114 | Empty State | Absent | Combine a short explanation and contextual action on a quiet card. |
| FR-120 | Alert Dialog | Absent | Adapt Dialog for explicit confirmation, cancellation and safe initial focus. |
| FR-121 | Sheet | Absent | Anchor a paper panel to logical start or end and define mobile overflow. |
| FR-121 | Drawer | Partial · illustrated bottom share sheet | Add handle, swipe, close button and accessible keyboard alternative. |
| FR-122 | Popover | Absent | Use a compact anchored card with collision-aware positioning. |
| FR-122 | Hover Card | Absent | Offer a larger preview with a keyboard and touch path to the same information. |
| FR-123 | Context Menu | Absent | Reuse Dropdown Menu rows and provide a discoverable alternate trigger. |
| FR-123 | Menubar | Partial · illustrated desktop menu strip | Design top-level open states, keyboard navigation and nested menus. |
| FR-130 | Breadcrumb | Partial · illustrated .crumbs | Use linked ancestors, current-page text and mirrored separators. |
| FR-130 | Pagination | Absent | Combine page buttons, current-page marker, previous and next controls. |
| FR-131 | Navigation Menu | Direct · header and FAQ navigation | Extend link highlights to active page, disclosure and mobile variants. |
| FR-132 | Sidebar | Partial · illustrated .app-side | Define expanded rail, collapsed labels and mobile panel. |
| FR-133 | Accordion | Partial · independent FAQ disclosures | Define grouped single and multiple expansion and trigger focus. |
| FR-133 | Collapsible | Direct · native details and summary with plus/minus | Preserve the open cue and support controlled state. |
| FR-134 | Command | Absent | Compose Dialog, search field, grouped results, shortcuts and no-results message. |
| FR-135 | Scroll Area | Partial · overflow in table wrapper and dialog | Add accessible viewport, thumb and orientation variants. |
| FR-135 | Aspect Ratio | Direct · 16:10 scene frame | Define crop and containment when the ratio changes. |
| FR-135 | Resizable | Absent | Define divider, grab handle, keyboard focus and constrained sizes. |
| FR-160 | Field | Absent | Compose Label, control, required cue, hint and linked error. Preserve native submission and reset. |

## Cross-cutting gaps

| Requirement | Evidence and proposed rule |
| --- | --- |
| FR-001–012, FR-053 | The site specifies a light canvas. A dark phone in a scene is an illustration. For a dark theme, exchange paper and ink roles, derive surface steps from their lightness differences and tune foreground lightness to meet AA on each actual surface. Check transparent highlights after compositing. Record derived aliases, changes and failed pairs in DECISIONS.md. |
| FR-003, FR-040–043 | The reference gives Latin typography and physical offsets. Approve Arabic faces and check shaping, diacritics, baselines, mixed-script codes and overflow. Replace physical offsets with logical tokens. Mirror directional arrows, preserving checkmarks and logos. |
| FR-030, FR-052 | Default, hover, keyboard outlines and a pressed download action exist. Extend these to each interactive variant. Separate focus from selection. Preserve visible focus even when a control appears inside a dialog. |
| FR-030, FR-054 | Disabled controls lose hover lift and use a muted surface. Read-only controls keep readable text and selection. Busy actions preserve width and expose a status. Use static cues when motion is reduced. |
| FR-030, FR-151–153 | Invalid controls need a contrasting outline plus linked text. Selection uses a marker and a second cue. Checks, dots and mixed marks must remain recognizable without color. Expand mobile hit areas to the specified minimum without enlarging decorative glyphs. |
| FR-140–146, FR-180–182 | The native dialog does not define nested portals, collision handling, mobile conversion or gesture behavior. Specify focus restoration, dismissal policy and scroll locking. Cover Drawer swipe in P1. Reserve Carousel gestures for FR-302 in P2. |

## Documentation surfaces to approve

The documentation needs reusable compositions beyond the individual names in the specification. Keep these in the kit so the MDX site only arranges kit parts.

| Documentation need | Candidate composition | Missing visual decisions |
| --- | --- | --- |
| Hero and installation | Typography, Card, Button, Kbd and inline code | Installation command wrapping, copied and failed feedback |
| Preview / Code | Tabs, Card, Scroll Area, Icon Button and Toast | Source block, copy control, preview frame and error fallback |
| Foundations | Card, Table, Badge and Typography | Token swatch with accessible name, contrast value and pass/fail text |
| Navigation and search | Sidebar, Navigation Menu, Collapsible, Command and Kbd | On-page outline, active anchor, previous/next links and empty search |
| Global preferences | Toggle Group, Select and Tooltip | System theme, direction selection and synchronized examples |
| Blocks placeholder | Empty State | Empty copy only. No P2 block templates |

## Original review questions (resolved in DECISIONS.md)

1. Authorize derivation of the **26 absent** components and completion of the **16 partial** references, or supply designs for selected rows by FR and component name.
2. Approve a derived dark palette, accessible role-specific contrast adjustments, Arabic type pairing and the state rules above. Keep original visual samples distinguishable from proposed values.
3. Approve kit-level documentation compositions or supply alternative designs. The core total of 54 excludes these additional compositions.

The release checklist remains in [PROGRESS.md](PROGRESS.md). Record the approved scope and exceptions in [DECISIONS.md](DECISIONS.md).
