# Toggle · FR-102

```tsx
import { Toggle, Icon } from "@kharbasha/ui";
import { Bold } from "lucide-react";

<Toggle aria-label="Bold"><Icon icon={Bold} /></Toggle>
<Toggle variant="outline" defaultPressed>Pinned</Toggle>
```

| Prop | Values | Default |
| --- | --- | --- |
| variant | default, outline | default |
| size | sm, md | md |
| pressed, defaultPressed, onPressedChange | Controlled or uncontrolled state | Unset |
| disabled, ref, className and native props | Forwarded to button | Unset |

Built on the Radix Toggle primitive: a button with `aria-pressed`, toggled by click, Space or Enter. Icon-only toggles need an `aria-label`.

Design approved 24 December 2026 (deferred designs, batch 1): the pressed state matches a Toggle Group item, a marker fill with the pressed shadow and a one-stroke sink. Outline toggles use a dashed edge until pressed. Disabled toggles turn dashed and muted.
