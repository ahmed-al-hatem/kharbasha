# Calendar · FR-104

```tsx
import { Calendar } from "@kharbasha/ui";

<Calendar value={day} onValueChange={setDay} />
<Calendar mode="range" value={range} onValueChange={setRange} numberOfMonths={2} />
```

| Prop | Values | Default |
| --- | --- | --- |
| mode | `single` or `range` | single |
| value, defaultValue, onValueChange | An ISO date (`YYYY-MM-DD`), or `{ from, to }` in range mode | Unset |
| month, defaultMonth, onMonthChange | The first month shown | The selected date, or today |
| numberOfMonths | Months side by side | 1 |
| min, max, isDisabled | Days that can't be picked | Unset |
| weekStartsOn | 0 is Sunday … 6 is Saturday | From the locale (Saturday for `ar-SY`, Sunday for `en-US`) |
| digits | `latn` or `arab` (Arabic-Indic) | latn |
| today | Overrides today's date for tests and server rendering | The device date |

Month and day names come from `Intl` in the active LocaleProvider, with the Gregorian calendar and no date library. Values are plain ISO strings, so there are no time zone shifts.

Keyboard: arrow keys move by a day or a week (left and right swap in RTL), Home and End go to the start and end of the week, Page Up and Page Down change the month, and Shift with them changes the year. Enter or Space picks the focused day. Today has a dashed ring, and disabled days are struck through.

Design approved 24 December 2026 (deferred designs, batch 4).
