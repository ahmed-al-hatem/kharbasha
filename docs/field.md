# Field · FR-160

```tsx
import { Field, Input } from "@kharbasha/ui";

<Field required error={errors.email?.message}>
  <Field.Label optional>Email</Field.Label>
  <Field.Control><Input type="email" {...register("email")} /></Field.Control>
  <Field.Description>We reply here.</Field.Description>
  <Field.Error />
</Field>
```

| Part | Props | Notes |
| --- | --- | --- |
| Field | controlId, required, disabled, invalid, error, native div props | Shares ids and state with its parts |
| Field.Label | optional, Label props | Points at the control; `required` adds the decorative star, `optional` adds "(optional)" |
| Field.Control | One child | Passes id, aria-describedby, aria-invalid, required and disabled to the child |
| Field.Description | Native p props | Linked to the control while rendered |
| Field.Error | children or the Field's `error` | Renders nothing until there is a message, then sits on the pink error note |

The control is described by the description and the error only while they are on screen, so assistive technology never reads a missing id. Works with any control that takes these attributes: Input, Textarea, Select's trigger, Checkbox, Switch and custom controls through `useField()`.

Design approved 24 December 2026 (deferred designs, batch 1): label in semibold ink, required star in destructive ink, optional note in pencil, error text on the `error` note with an alert icon.
