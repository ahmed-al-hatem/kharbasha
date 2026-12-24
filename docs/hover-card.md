# Hover Card · FR-122

```tsx
import { HoverCard } from "@kharbasha/ui";

<HoverCard>
  <HoverCard.Trigger href="/u/ahmad">@ahmad</HoverCard.Trigger>
  <HoverCard.Content>…</HoverCard.Content>
</HoverCard>
```

| Part | Props | Notes |
| --- | --- | --- |
| HoverCard | openDelay (500), closeDelay (300) | Opens on hover or keyboard focus |
| HoverCard.Content | variant, size, tape (true), side, align | Popover panel with a strip of tape on the edge |

A preview only: it does not open on touch screens, so keep everything in it reachable elsewhere on the page, usually through the trigger's own link.

Design approved 24 December 2026 (deferred designs, batch 2).
