# Slider · FR-101

```tsx
import { Field, Slider } from "@kharbasha/ui";

<Field>
  <Field.Label>Volume</Field.Label>
  <Slider name="volume" defaultValue={[40]} showValue />
</Field>
<Slider defaultValue={[20, 80]} thumbLabels={["Lowest price", "Highest price"]} />
```

| Prop | Values | Default |
| --- | --- | --- |
| value, defaultValue, onValueChange | An array: one number, or two for a range | `[min]` |
| min, max, step | Limits and step | 0, 100, 1 |
| orientation | `horizontal` or `vertical` | horizontal |
| thumbLabels | A name for each thumb, needed for ranges | The Field label |
| showValue | Shows the value on a yellow note while a thumb is held or focused | false |
| format | `Intl.NumberFormatOptions` for the note and screen readers | Plain number |
| digits | `latn` or `arab` (Arabic-Indic) | latn |
| marks | `{ value, label? }[]` ticks under the track | None |
| name, form | Hidden inputs for plain forms, one per thumb | Unset |
| disabled, invalid, dir | Also read from a surrounding Field | Unset |

Built on the Radix Slider. Arrow keys move by a step (in RTL the right arrow lowers the value), Page Up and Page Down by ten steps, Home and End to the limits.

Design approved 24 December 2026 (deferred designs, batch 5).
