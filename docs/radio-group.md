# Radio Group · FR-062

```tsx
import { RadioGroup, Label } from "@kharbasha/ui";

<RadioGroup aria-label="Paper" name="paper" defaultValue="grid">
  <RadioGroup.Item id="grid" value="grid" />
  <Label htmlFor="grid">Squared</Label>
  <RadioGroup.Item id="plain" value="plain" disabled />
  <Label htmlFor="plain">Plain</Label>
</RadioGroup>
```

| Part | Prop | Values | Default |
| --- | --- | --- | --- |
| RadioGroup | value, defaultValue, onValueChange | Controlled or initial value | Unset |
| RadioGroup | orientation | vertical or horizontal | vertical |
| RadioGroup | invalid | Sets aria-invalid on the group | Unset |
| RadioGroup | dir | ltr or rtl, defaults to DirectionProvider | Provider |
| RadioGroup | name, required, disabled, loop | Forwarded to Radix | Unset |
| RadioGroup.Item | value, disabled, size (sm, md, lg) | Item value and appearance | md |

Built on Radix Radio Group. The group is one tab stop. Arrow keys move and select, skip disabled items and follow the reading direction in RTL. A hidden native input submits the selected value.

No direct reference exists. Items are circles with the paper stroke and pressed shadow. The checked item fills with the primary marker and an ink dot.
