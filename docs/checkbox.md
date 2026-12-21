# Checkbox · FR-062

```tsx
import { Checkbox, Label } from "@kharbasha/ui";

<Checkbox id="news" name="news" value="yes" defaultChecked />
<Label htmlFor="news">Newsletter</Label>
<Checkbox aria-label="Select all" checked="indeterminate" onCheckedChange={setChecked} />
<Checkbox aria-label="Terms" invalid aria-describedby="terms-error" />
<Checkbox aria-label="Syncing" loading />
```

| Prop | Values | Default |
| --- | --- | --- |
| size | sm, md, lg | md |
| checked, defaultChecked | true, false or "indeterminate" | Unset |
| onCheckedChange | Receives the next checked value | Unset |
| invalid | Sets aria-invalid | Unset |
| loading | Disables the control and sets aria-busy | false |
| name, value, required, disabled, ref and native button props | Forwarded to the Radix root | Unset |

Built on Radix Checkbox. Space toggles it, the mixed state is announced as `aria-checked="mixed"` and a hidden native input submits `name=value` and follows form reset.

No direct reference exists. The box reuses the small corner radius, paper stroke and pressed shadow. Checked and mixed states fill with the primary marker and draw a Lucide check or minus in ink.
