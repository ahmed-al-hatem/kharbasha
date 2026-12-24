# Combobox · FR-100

```tsx
import { Combobox, Field } from "@kharbasha/ui";

<Field>
  <Field.Label>City</Field.Label>
  <Combobox name="city" options={[{ value: "dam", label: "Damascus" }]} />
</Field>
<Combobox multiple aria-label="Stack" name="stack" options={tags} onCreate={addTag} />
```

| Prop | Values | Default |
| --- | --- | --- |
| options | `{ value, label, keywords?, disabled? }[]` | Required |
| multiple | Picks several values, shown as removable chips | false |
| value, defaultValue, onValueChange | A string, or a string array with `multiple` | Unset |
| name, form | Adds hidden inputs for plain forms and Server Actions | Unset |
| placeholder, searchPlaceholder, empty | Text for the trigger, the search field and the empty list | Translated |
| onCreate | Offers to add the typed text when it matches no label | Unset |
| disabled, invalid, aria-label, dir | Also read from a surrounding Field | Unset |

Built from Popover, the Command list and Field. In multiple mode, Backspace in an empty search field removes the last chip, and the list stays open between picks.

Design approved 24 December 2026 (deferred designs, batch 3).
