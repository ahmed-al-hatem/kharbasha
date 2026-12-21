# Button · FR-060

```tsx
import { Button } from "@kharbasha/ui";
import { Download } from "lucide-react";

<Button size="lg"><Download aria-hidden />Download</Button>
<Button variant="secondary" size="sm">Cancel</Button>
<Button variant="ghost" asChild><a href="/guide">Read the guide</a></Button>
<Button variant="destructive" disabled>Remove</Button>
<Button type="submit" loading loadingText="Saving">Save draft</Button>
```

| Prop | Values | Default |
| --- | --- | --- |
| variant | primary, secondary, ghost, destructive | primary |
| size | sm, md, lg | md |
| type | button, submit, reset | button |
| loading | boolean | false |
| loadingText | Short localized progress text | Label with ellipsis |
| asChild | Pass one interactive element to Radix Slot | false |
| ref, className, disabled and native props | Forwarded to the root | Unset |

Tab focuses the native button. Enter and Space activate it. Slotted links use Enter. Pass the destination and its label directly to the child. When loading with a slot, put the progress text inside that child. Disabled slotted targets become inert. Native busy buttons disable activation and expose aria-busy. Use an adjacent live region for completion messages.

The three sizes follow the compact, standard and main download controls. The ghost style follows the paper secondary action. Destructive uses the contrast-adjusted palette. Disabled and busy styles derive from the muted paper surface. Pressing shortens the shadow. Reduced motion removes lift and transitions.
