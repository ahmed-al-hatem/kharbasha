# Progress · FR-112

```tsx
import { Progress } from "@kharbasha/ui/components/progress";

<Progress variant="task" size="md" value={3} max={4} aria-label="Upload" />;
```

| Prop                              | Values                   | Default   |
| --------------------------------- | ------------------------ | --------- |
| variant                           | reading, task            | reading   |
| size                              | sm, md, lg               | sm        |
| value                             | number, null for unknown | null      |
| max                               | positive number          | 100       |
| getValueLabel                     | (value, max) => string   | percent   |
| className, ref, native attributes | Radix Progress root      | inherited |

Supply aria-label or aria-labelledby and a visible status. Invalid numbers show a striped indeterminate state. Finite values are clamped into the range. Supply getValueLabel for localized units. The bar is read-only and has no keyboard commands.
