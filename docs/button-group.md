# Button Group · FR-105

```tsx
import { ButtonGroup, Button } from "@kharbasha/ui";

<ButtonGroup aria-label="Draft" variant="joined">
  <Button>Save</Button>
  <Button variant="secondary">Cancel</Button>
</ButtonGroup>;
```

| Prop                       | Values                                   | Default    |
| -------------------------- | ---------------------------------------- | ---------- |
| variant                    | spaced, joined                           | spaced     |
| orientation                | horizontal, vertical                     | horizontal |
| size                       | sm, md, lg spacing                       | md         |
| asChild                    | Use one slotted wrapper                  | false      |
| ref, className, aria-label | Native wrapper, utilities and group name | Unset      |

Use a translated name to describe related actions. Tab visits each enabled button in source order. Enter or Space activates a button. Joined groups share outlines and keep the children’s sizes. Keep joined labels short or choose vertical orientation on narrow screens. Spaced groups wrap automatically.
