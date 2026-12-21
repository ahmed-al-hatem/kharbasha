# Icon Button · FR-105

```tsx
import { IconButton, Icon } from "@kharbasha/ui";
import { ArrowRight } from "lucide-react";

<IconButton aria-label="Next page">
  <Icon icon={ArrowRight} directional />
</IconButton>;
```

| Prop              | Values                                   | Default  |
| ----------------- | ---------------------------------------- | -------- |
| aria-label        | Localized accessible name                | Required |
| variant           | paper, marker                            | paper    |
| size              | sm, md, lg                               | md       |
| loading, disabled | boolean                                  | false    |
| asChild           | Slot a link or other interactive element | false    |
| type              | button, submit, reset                    | button   |
| ref, className    | Native target and utility overrides      | Unset    |

Use Tab to focus and Enter or Space to activate a button. Links activate with Enter. Give directional arrows the directional prop so they mirror in RTL. Busy actions stay disabled with a dotted border. Supply a translated progress label while loading. The middle size combines the touch target with one outline width to match the gallery arrows.
