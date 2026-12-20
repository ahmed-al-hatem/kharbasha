# Kharbasha · Design inventory

**Phase 0 · 21 December 2026** · Evidence for FR-001–007, FR-030, FR-040–054 and NFR-02. This is a reference audit, not a component implementation.

[Landing page](https://twin-desk.vercel.app/) · [Production CSS](https://twin-desk.vercel.app/assets/index-BA9XXn4W.css) · [Interactions](https://twin-desk.vercel.app/assets/index-baig7bZO.js) · [Design brief](DESIGN.md) · [Requirements](ui-kit-requirements.md)

The page shell, including the APK dialog and gallery, is the design authority. Miniature operating systems, notifications and form controls drawn inside demo scenes are illustrations. Their internal colors and controls do not establish a public UI API. The [repository web client](https://github.com/InukaAsith/TwinDesk/tree/main/web) serves a different interface.

## Palette

Both CSS root blocks matter. The second adds three violet-family colors absent from the first block in DESIGN.md. Values are observed. Semantic roles below are proposed aliases subject to the contrast audit. Keep alpha channels intact and test against the final composited background.

| Source variable | sRGB hex | Proposed role and use |
| --- | --- | --- |
| `--paper` | #FCFAF5 | background, muted canvas |
| `--paper-2` | #FFFFFF | secondary, card, popover and input surface |
| `--ink` | #2A2620 | foreground, primary/secondary/accent text, border, input outline |
| `--pencil` | #6F6857 | muted foreground on paper, captions, dashed outlines |
| `--faint` | #D8D1C1 | decorative separators only |
| `--blue` | #2F5BD3 | link, ring and info ink on paper |
| `--red` | #D9472F | destructive/error source, progress and emphasis |
| `--green` | #2F9E5B | success source and decorative marks |
| `--hl` | #FFDE59BF | primary marker over paper, download action |
| `--hl-pink` | #FF92BA99 | marker.pink |
| `--hl-green` | #8CE296A6 | marker.green, demo action |
| `--hl-orange` | #FFB2669E | marker.orange, hotspot |
| `--hl-purple` | #C4A0FF8C | marker.purple, release and connection chips |
| `--hl-cyan` | #6ED6E68C | marker.cyan |
| `--hl-blue` | #8CBEFF80 | marker.blue, demo action and seal |
| `--hl-violet` | #A082FF73 | marker.violet |
| `--tape` | #FFECA0B3 | decorative tape |
| `--note-yellow` | #FFF3A8 | accent, announcement and warning surface |
| `--note-pink` | #FFD3E2 | note.pink, candidate error surface |
| `--note-blue` | #D6E8FF | note.blue, info surface |
| `--note-green` | #D7F5D9 | note.green, success surface |
| `--note-orange` | #FFE2C4 | note.orange |
| `--note-purple` | #E6DCFF | note.purple, alternate callout |
| `--violet` | #6A48E8 | alternate link and illustration accent |
| `--grid` | #6EA0D214 | paper grid stroke |
| `--shadow` | #2A2620CC | hard elevation |

Use ink as the candidate foreground for pastel notes. Treat status hues and readable text separately. A red stamp with white text is evidence of the source styling, not an approved AA pair. Additional source colors include scene cream #FDF0D8, hint yellow #FFF3B0, backdrop #2A262073 and scrolled-header shadow #2A262080. The site declares a light color scheme. Product screenshots showing dark windows do not define a dark website palette.

## Typography

Local swap fonts include Caveat 600/700, Shantell Sans Variable 300–800 and JetBrains Mono 400. Display code requesting a heavier mono weight may synthesize it. No Arabic font files are declared. **Proposed Arabic extension** — Marhey for short display text and Noto Sans Arabic for body copy, subject to approval. Keep code in JetBrains Mono with Arabic fallback. Test diacritics, mixed-script baselines and line clipping before deriving Arabic line heights.

Sizes are CSS pixels except where a viewport unit appears. Triples denote the minimum, preferred value and maximum of a fluid clamp.

| Role and selector | Typeface / weight | Size | Line height |
| --- | --- | --- | --- |
| Hero h1 | Caveat 700 | 56 / 7.4vw / 108, then 60 / 18.5vw / 96 at ≤980 | 0.92, tracking 0.5px |
| Download h2 | Caveat 700 | 56 / 9vw / 110 | 1.05 |
| Chapter h2 | Caveat 700 | 38 / 5.2vw / 62 | 1.05 |
| Comic strip heading | Caveat 700 | 34 / 5vw / 60 | 1.08 |
| Callout heading | Caveat 700 | 30 / 3.4vw / 40 | 1.05 |
| Brand / chapter number | Caveat 700 | 30 / 25 respectively | 1 |
| Screenshot caption | Caveat 600 | 22 | 1.2 |
| Feature step h3 | Shantell Sans bold | 22 / 2.3vw / 30 | 1.22 |
| Hero lead | Shantell Sans 400 | 17 / 1.7vw / 21 | 1.55 |
| Body / small | Shantell Sans 400 | 17 / 14 respectively | 1.65 inherited |
| Mini card / dialog | Shantell Sans 400 | 15 / 16 respectively | 1.5 / 1.55 |
| Chip / release stamp | Shantell Sans 600 / 700 | 13 / 12 respectively | 1 |
| Inline code / keyboard key | JetBrains Mono 400 | 14.5 / 13 respectively | normal |
| Code block | JetBrains Mono 400 | 13.5 | 1.6 |

## Layout, space and shape

- The paper pattern uses two perpendicular 1px grid strokes repeating every 28px. Main inline padding is 16px. Hero width caps at 1280px, with 0.9fr and 1.1fr columns, row gap 24px, column gap 24 / 4vw / 56 and top padding 26 / 4vw / 52. Lead text caps at 620px.
- Chapter width caps at 1320px. Its opening space is 100 / 12vw / 160. The story uses 1fr and 1.85fr columns with a 24 / 3.5vw / 52 gap. Split illustrations use 1.1fr and 1fr within 1180px.
- FR-004 can reuse observed 4px multiples such as 4, 8, 12, 16, 20, 24, 28, 36, 40, 48 and 56. Preserve optical exceptions such as 6, 10, 13, 14, 18, 22 and 26 as named recipe tokens. Rounding them changes the reference.
- Primary paper shape uses the full asymmetric ellipse `255px 15px 225px 15px / 15px 225px 15px 255px`. The scene uses `16px 8px 18px / 8px 18px 8px 16px`. Small shapes include code 4px, photo 6px, tag 8px, nav 12px, FAQ tab 12px 4px, mini card 14px 6px 16px 5px, pill 999px and circle 50%.
- Outlines use 1.5px for chips, 2px for paper, 2.5px for the scene and 3px for the dashed seal. Focus is a dashed blue 2.5px outline with 3px offset. Ink shadows use zero blur and offset pairs of 1×1, 2×3, 3×3, 3×4, 3×5, 4×5, 5×6, 5×7, 5×8 and 6×9. The sticky header uses 0 6px 18px −14px after scroll.
- Observed stacking includes story controls 3, hint 30, floating download 40, header 50 and progress 60. These are local layers. FR-005 needs a separate global ordering for portals.

## Component evidence

Measurements use CSS pixels. Four-sided padding is listed in source order for LTR. Translate to logical block and inline roles for implementation. A missing state is unspecified, not implied by a nearby illustration.

| Pattern and selector | Observed variants, dimensions and behavior |
| --- | --- |
| Reading progress and header · `.progress`, `.top` | Fixed 4px red progress line. Sticky 90% paper header, 6px blur, 2px dashed divider, 16px gap. Brand tilts −10° and scales to 1.06 on hover. |
| Navigation · `.top nav`, `.nav-dl` | Links 16px/500, padding 4×10, yellow hover or blue for GitHub. Highlighted download has 18px icon, 6px gap and 2×3 shadow rising to 3×4. |
| Announcement and trust list · `.new-pill`, `.trust` | Yellow paper with 15px label, padding 6/14/6/8, −1.5° resting tilt, straightens and lifts 2px on hover. Trust list wraps with 4×20 gap. |
| Download · `.dl`, `.small-dl`, `.dl-main` | Standard label 18, icon 30, padding 10/22/10/16, 12 gap. Compact 17, icon 26, padding 8/16/8/12. Main 22 with yellow marker, padding 13/28/13/20. Shadow 3×4 → 5×7 hover → 1×1 pressed. |
| Secondary and demo actions · `.ghost`, `.try`, `.try-link` | White secondary 17/600, padding 10×20, shadow 2×3 → 3×5. Demo 16/600, padding 8×18, blue, green or purple marker, hover tilt −1° and lift 2px. Inline demo link uses Caveat 26/700. |
| Platform choices · `.platforms` | White chips, 1.5px outline, padding 10×14, 14.5/1.3 text and 12 gap. Hover lifts 3px and mixes 45% marker with white. |
| Drawings and emphasis · `.scene`, `.hl`, `.panels` | 16:10 cream illustration, standard shadow 6×7. Stroke minimums 1.5 and 1 with container scaling. Inline highlights sweep across text. Three comic panels have a 16–30 gap. SVG wobble uses fractal noise 0.03, two octaves, seed 3 and displacement 2.2. |
| Feature cards · `.news a`, `.card3`, `.minis li` | News padding 16×18, 44 icon column, hover 50% yellow note and 5×7 shadow. Static three-up card padding 20/22/22. Mini dashed card padding 16/16/18 becomes solid and lifts 3px on hover. |
| Pairing · `.pairs a`, `.pair-hot` | 1220-wide grid, 20 gap, padding 14/16/18, 34 circle. Hover raises shadow 4×5 → 6×9 and mixes 45% yellow note with white. Featured variant uses 60% purple note then solid purple. |
| Story · `.v3s`, `.reel` | Sticky drawing switches to a screenshot reel with counter, caption and hint. Inactive text opacity 0.25 → 1 when active. Recheck readability before adopting. Mobile text becomes a solid card with padding 16/16/18. |
| Photo, gallery and tabs of tape · `.print`, `.strip-ios`, `.gal-nav` | Paper frame padding 12, tape 110×30. Scroll-snap figures 170 / 18vw / 220 with 26 gap. Circular 46×46 arrow buttons turn yellow and rotate −6° on hover. This gallery is reference only. |
| Callouts · `.band`, `.way`, `.honest` | Yellow, green or purple band max 1060, padding 24 and fluid 20–40 inline, ±0.6° tilt. Two route cards use yellow and purple at ±0.7°. Dashed informational note max 820, padding 14×20. |
| Connections · `.link-card`, `.pill` | Padding 14/14/16 with 13/600 pill padded 6×10. Wi-Fi green, BLE blue, direct yellow, hotspot orange, USB and Tailscale purple. |
| Comparison and app tables · `.what`, `.apps-t` | Scrollable frame max 900 or 1100. Table minimum 560 or 760. Cells padded 8×10 with 1.5px dashed rows. Group headings, supported, missing and transfer cells have distinct treatments. |
| Live demo · `.device-spot`, `.print.live` | Poster swaps with a live stage. Device hotspots expose captions on hover or visible focus. A desktop-only notice can appear. These labels give partial tooltip evidence. |
| Setup and privacy · `.steps`, `.privacy-card` | Four setup papers padded 26/22/22, offset 54×54 counters. Privacy paper padding 22–36 and 132 circular seal rotated 10°. |
| Download cards and platform tags · `.dl-card`, `.works` | Padding 18/20/16 with 14 column gap. Detected platform receives marker and moves first. iOS uses a 70% purple tint. Hover shadow 5×8, pressed 1×1. Compatibility chips use 14.5 text and 6×12 padding. |
| Code and copy · `.code`, `.copy`, `kbd` | Frame padding 12/16/14, code scrolls or wraps for download commands. Copy uses blue Caveat 18/600. Keyboard keys use 1.5px outlines with a 3px base. |
| Disclosures · `.qa`, `.hood`, `.first-launch` | FAQ max 860 with 14×18 summary padding. Open and closed indicators use minus and plus. Topic anchors switch from dashed to solid with marker fill on hover. Technical details and setup help use disclosure summaries. |
| Release history · `.ver`, `.tag`, `.badge` | Timeline gap 20, card padding 14×20. Latest uses 55% yellow note and padding 20/24/22. Mono tags 15 or 17. Uppercase stamp 12 with 0.06em tracking. Expandable history. |
| APK notice · `.apk-note` | Native dialog max 560 or viewport minus 32. Backdrop blur 2. Scrollable paper padding 26/26/22, shadow 5×6, yellow inset, 18 close control, underlined confirmation and download. |
| Floating download and footer · `.float-dl`, `.foot` | Fixed action rises from below the viewport, hidden during demo. Footer max 1000 with 2px dashed divider, centered links and pencil copy. |

## Responsive and motion evidence

Later stylesheet rules override older grid definitions. The table records effective maximum-width breakpoints in CSS pixels.

| Width | Change |
| --- | --- |
| 1200 / 700 / 420 | Connection grid changes from six columns to three, two, one |
| 1100 / 760 / 400 | Platform grid changes from six columns to three then two, with compact link padding at 400 |
| 1080 / 480 | Hide secondary navigation, then hide GitHub text and version chip |
| 1000 / 600 | News cards change from three columns to two then one |
| 1000 / 560 | Pair cards change from four columns to two then one |
| 1000 / 540 | Download cards change from four columns to two then one |
| 1000 / 480 | Minis change from four columns to two then one |
| 980 | Center hero and stack copy over art |
| 900 / 560 | Setup steps change from four columns to two then one. At 900, stack feature stories, split panels and three-up cards. At 560, expand floating action across available width |
| 860 / 820 / 800 | Collapse release columns and route cards at 860, comic panels at 820 and screenshot pairs at 800 |
| 600 | Stack callout band and privacy seal vertically |

Recurring transition curve is `cubic-bezier(.2,.8,.2,1)`. Action hover takes 150ms, card lift 180ms and fill 200ms. Dialog entrance takes 350ms. Story text takes 450ms. Reveal fades for 800ms and moves for 900ms from 34px below, at 0.985 scale and an additional 1.6° tilt. Siblings stagger by 90ms in groups of six. Highlights take 900ms after a 250ms delay.

Ambient scenes use 2.4s icon nudges, 2.6s strokes, 4s floats, 5s stepped typing, 5–6s pointer passes and 7s file drags. They explain the product and are separate from control feedback. Reduced-motion rules suppress scene loops, reveal transforms and story snapping. The JavaScript pauses offscreen scenes and schedules scroll work through animation frames.
