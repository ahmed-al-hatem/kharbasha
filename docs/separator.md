# Separator · FR-066

```tsx
import { Separator } from "@kharbasha/ui/components/separator";

<Separator decorative={false} variant="solid" />;
```

| Prop                              | Values                  | Default    |
| --------------------------------- | ----------------------- | ---------- |
| variant                           | default (dashed), solid | default    |
| size                              | sm, md, lg              | md         |
| orientation                       | horizontal, vertical    | horizontal |
| decorative                        | boolean                 | true       |
| asChild                           | boolean                 | false      |
| className, ref, native attributes | Radix Separator.Root    | div        |

Set decorative to false between logical groups to expose the separator role and increase contrast. A vertical line stretches in a flex row. Both orientations are static, with no keyboard interaction or resizing.
