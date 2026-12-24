# File Upload · FR-106

```tsx
import { Field, FileUpload } from "@kharbasha/ui";

<Field>
  <Field.Label>Attachments</Field.Label>
  <FileUpload name="attachments" accept=".pdf,image/*" maxSize={5_000_000} onUpload={upload} />
</Field>
```

| Prop | Values | Default |
| --- | --- | --- |
| accept | Like the native attribute: `.pdf,image/*` | Anything |
| multiple, maxFiles | How many files the list keeps | true, no limit |
| maxSize | Largest file in bytes | No limit |
| value, defaultValue, onValueChange | `File[]` | Empty |
| onReject | Gets `{ file, reason }[]` for type, size or count | Unset |
| onUpload | `(file, report) => Promise`: call `report(0…100)`, throw to show an error | Unset |
| name, form | Keeps the files in a native file input for plain forms | Unset |
| hint | Replaces the size line under the prompt | Translated |
| disabled, invalid, aria-label, dir | Also read from a surrounding Field | Unset |

The kit never sends files: `onUpload` is where your own upload code runs, and the list shows its progress with Progress. Files can be dropped, pasted into the focused zone, or picked with Enter or Space. Rejections show on an error note, and progress and errors are announced through a status region.

Design approved 24 December 2026 (deferred designs, batch 5).
