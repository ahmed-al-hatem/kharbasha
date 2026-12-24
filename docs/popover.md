# Popover · FR-122

```tsx
import { Popover, Button } from "@kharbasha/ui";

<Popover>
  <Popover.Trigger asChild><Button variant="secondary">Dimensions</Button></Popover.Trigger>
  <Popover.Content arrow aria-label="Dimensions">
    …
    <Popover.Close />
  </Popover.Content>
</Popover>
```

| Part | Props | Notes |
| --- | --- | --- |
| Popover.Content | variant: paper, note; size: sm, md, lg; arrow; side, align, sideOffset; portalContainer | A floating panel with mini corners and the paper shadow |
| Popover.Close | children or none | With no children, a translated icon button in the inline-end corner |
| Popover.Anchor | Radix anchor | Positions the panel against another element |

Built on Radix Popover. Focus moves into the panel when it opens and returns to the trigger on Escape or close. Focus is not trapped. `side` and `align` use start and end, so the panel mirrors in right-to-left. Give the panel an `aria-label` or a heading.

Design approved 24 December 2026 (deferred designs, batch 2): the same panel as Dropdown Menu, with an optional drawn tail toward the trigger.
