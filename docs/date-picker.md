# Date Picker · FR-104

```tsx
import { DatePicker, Field } from "@kharbasha/ui";

<Field>
  <Field.Label>Due date</Field.Label>
  <DatePicker name="due" />
</Field>
```

| Prop | Values | Default |
| --- | --- | --- |
| value, defaultValue, onValueChange | An ISO date (`YYYY-MM-DD`), or an empty string | Unset |
| name, form | Adds a hidden input with the ISO date | Unset |
| format | `Intl.DateTimeFormatOptions` for the field's text | Weekday, day, month and year |
| placeholder | Text before a date is picked | Translated |
| min, max, isDisabled, weekStartsOn, digits, today | Passed to the Calendar | Unset |
| disabled, invalid, id, aria-label, dir | Also read from a surrounding Field | Unset |

A button that opens a Calendar in a Popover, with Today and Clear in its footer. Picking a day closes it and returns focus to the field. Typing a date into the field is not supported yet.

Design approved 24 December 2026 (deferred designs, batch 4).
