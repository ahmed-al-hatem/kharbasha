# Input · FR-061

```tsx
import { Input } from "@kharbasha/ui";

<label htmlFor="title">Title</label>
<Input id="title" name="title" required defaultValue="Field notes" />
<Input size="sm" aria-label="Account" variant="compact" readOnly value="Guest" />
<Input size="lg" aria-label="Email" type="email" invalid aria-describedby="error" />
<p id="error">Enter a valid address.</p>
<Input aria-label="Saving draft" loading defaultValue="Draft" />
<Input aria-label="Unavailable" disabled />
```

| Prop | Values | Default |
| --- | --- | --- |
| variant | paper or compact | paper |
| size | sm, md, lg | md |
| htmlSize | Native character width hint | Unset |
| value, defaultValue | Native controlled or initial value | Unset |
| onValueChange | Receives new string after native onChange | Unset |
| invalid | Overrides aria-invalid | Unset |
| loading | Sets readOnly and aria-busy | false |
| ref, className, name, readOnly, disabled and native props | Forwarded to input | Unset |

Use native labels and reference the error text by ID. Tab reaches editable and read-only fields. Native editing and form reset remain available. Controlled fields must update the value on change. The void input element has no slot.

The paper variant combines the observed input surface with the paper outline and small shadow. Compact borrows the mini-card corners. Focus uses the shared dashed outline. Disabled fields have muted ink. Loading uses a dotted edge and invalid fields have a dashed destructive border.
