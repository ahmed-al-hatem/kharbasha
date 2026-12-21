# Textarea · FR-061

```tsx
import { Textarea } from "@kharbasha/ui";

<label htmlFor="note">Note</label>
<Textarea id="note" name="note" rows={4} />
<Textarea aria-label="Signed" variant="compact" size="sm" readOnly value="Approved" />
<Textarea aria-label="Bio" invalid aria-describedby="bio-error" />
<Textarea aria-label="Saving" loading defaultValue="Draft" />
<Textarea aria-label="Locked" disabled />
```

| Prop | Values | Default |
| --- | --- | --- |
| variant | paper or compact | paper |
| size | sm, md, lg | md |
| value, defaultValue | Native controlled or initial value | Unset |
| onValueChange | Receives the new string after native onChange | Unset |
| invalid | Overrides aria-invalid | Unset |
| loading | Sets readOnly and aria-busy | false |
| ref, className, rows, name, readOnly, disabled and native props | Forwarded to textarea | Unset |

A native multiline field: Tab focuses it, Enter inserts a line break and form reset restores the default value. Use a native label and reference error text by ID. Resizing is vertical only and turns off when disabled.

No direct reference exists. It shares the Input states: paper outline and small shadow, ring-colored border on hover, dotted edge while loading, dashed destructive border when invalid and a dashed muted surface when disabled.
