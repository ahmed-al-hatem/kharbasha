# Toggle Group · FR-102

```tsx
import { ToggleGroup } from "@kharbasha/ui";

<ToggleGroup type="single" aria-label="View" name="view" defaultValue="grid">
  <ToggleGroup.Item value="grid">Grid</ToggleGroup.Item>
  <ToggleGroup.Item value="list">List</ToggleGroup.Item>
</ToggleGroup>;
```

| Prop                                                 | Values                                         | Default         |
| ---------------------------------------------------- | ---------------------------------------------- | --------------- |
| type                                                 | single, multiple                               | Required        |
| variant                                              | paper, muted                                   | paper           |
| size                                                 | sm, md, lg                                     | md              |
| orientation                                          | horizontal, vertical                           | horizontal      |
| value, defaultValue, onValueChange                   | string for single or string array for multiple | Empty selection |
| name, form                                           | Native form key and optional owner ID          | Unset           |
| disabled, loop, rovingFocus, asChild, ref, className | Radix group props                              | Radix defaults  |
| Item.value                                           | Unique nonempty string                         | Required        |

Tab enters the group. Use arrow keys, Home or End to move and Space or Enter to change selection. Single mode permits clearing. Provide an accessible label. Multiple selections repeat the form key. Uncontrolled form reset restores defaultValue. Reset controlled values in the form owner.
