# Date Range Picker · FR-104

```tsx
import { DateRangePicker } from "@kharbasha/ui";

<DateRangePicker
  name="period"
  presets={[{ label: "Last 7 days", range: { from: "2026-12-18", to: "2026-12-24" } }]}
/>
```

| Prop | Values | Default |
| --- | --- | --- |
| value, defaultValue, onValueChange | `{ from, to }` as ISO dates | Unset |
| presets | `{ label, range }[]` listed beside the calendar | None |
| name, form | Adds `${name}From` and `${name}To` hidden inputs | Unset |
| numberOfMonths | Months side by side | 2 |
| placeholder | Text before a range is picked | Translated |
| min, max, isDisabled, weekStartsOn, digits, today | Passed to the Calendar | Unset |
| disabled, invalid, id, aria-label, dir | Also read from a surrounding Field | Unset |

The first click sets the start and the second the end, in either order. The choice stays a draft until Apply, so closing with Escape keeps the old range. Apply with only a start picks that one day. The field shows the range with `Intl.DateTimeFormat.formatRange`.

Design approved 24 December 2026 (deferred designs, batch 4).
