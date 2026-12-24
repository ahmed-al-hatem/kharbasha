# Sheet · FR-121

```tsx
import { Sheet } from "@kharbasha/ui";

<Sheet>
  <Sheet.Trigger>Edit profile</Sheet.Trigger>
  <Sheet.Content side="end">
    <Sheet.Header>
      <Sheet.Title>Edit profile</Sheet.Title>
      <Sheet.Description>Changes save when you press Save.</Sheet.Description>
    </Sheet.Header>
    …
    <Sheet.Footer>…</Sheet.Footer>
  </Sheet.Content>
</Sheet>
```

| Part | Props | Notes |
| --- | --- | --- |
| Sheet.Content | side: start, end, top, bottom (end); hideClose; portalContainer | A panel fixed to one edge, with a translated close button |
| Sheet.Header, Sheet.Footer | Native div props | The footer sits at the bottom with a dashed rule |
| Sheet.Title, Sheet.Description | Dialog title and description | Name and describe the sheet |

Built on Radix Dialog, so focus is trapped and returns to the trigger. start and end follow the reading direction: `end` opens on the right in English and on the left in Arabic. Only the open edge has an outline, with the offset shadow and a strip of tape marking it. For a bottom sheet with swipe to close on phones, use Drawer.

Design approved 24 December 2026 (deferred designs, batch 2).
