# Switch · FR-062

```tsx
import { Switch, Label } from "@kharbasha/ui";

<Switch id="sync" name="sync" checked={on} onCheckedChange={setOn} />
<Label htmlFor="sync">Sync</Label>
<Switch aria-label="Grid" size="sm" />
<Switch aria-label="Connecting" loading />
```

| Prop | Values | Default |
| --- | --- | --- |
| size | sm, md, lg | md |
| checked, defaultChecked, onCheckedChange | Controlled or initial state | Unset |
| invalid | Sets aria-invalid | Unset |
| loading | Disables the control and sets aria-busy | false |
| name, value, required, disabled, ref and native button props | Forwarded to the Radix root | Unset |

Built on Radix Switch with `role="switch"`. Space and Enter toggle it. The thumb travels toward the inline end, so it moves leftward in RTL. A hidden native input submits the value when on.

No direct reference exists. The track is a full-radius paper strip with the muted fill, the thumb is a card circle. On is the primary marker fill. Motion respects reduced-motion preferences.
