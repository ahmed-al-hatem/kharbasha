# Context Menu · FR-123

```tsx
import { ContextMenu } from "@kharbasha/ui";

<ContextMenu>
  <ContextMenu.Trigger>…</ContextMenu.Trigger>
  <ContextMenu.Content aria-label="Card actions">
    <ContextMenu.Item>Copy<ContextMenu.Shortcut>Ctrl C</ContextMenu.Shortcut></ContextMenu.Item>
    <ContextMenu.Separator />
    <ContextMenu.Item destructive>Delete</ContextMenu.Item>
  </ContextMenu.Content>
</ContextMenu>
```

| Part | Props | Notes |
| --- | --- | --- |
| ContextMenu.Trigger | Radix trigger | The area that opens the menu |
| ContextMenu.Content | variant: paper, note; size: sm, md, lg; portalContainer | The Dropdown Menu panel |
| ContextMenu.Item | destructive, disabled, onSelect | Marker fill when highlighted, struck through when disabled |
| CheckboxItem, RadioGroup, RadioItem, Label, Separator, Shortcut, Group, Sub, SubTrigger, SubContent | As in Dropdown Menu | Same look and keys |

Built on Radix Context Menu. It opens on right click, long press on touch screens, or the context menu key and Shift+F10 on the trigger. Arrow keys move, Enter runs an item, and submenus open toward the inline end.

Design approved 24 December 2026 (deferred designs, batch 2): the Dropdown Menu panel and items.
