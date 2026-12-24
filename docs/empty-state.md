# Empty State · FR-114

```tsx
import { EmptyState, Button, Icon } from "@kharbasha/ui";
import { Inbox } from "lucide-react";

<EmptyState>
  <EmptyState.Icon><Icon icon={Inbox} /></EmptyState.Icon>
  <EmptyState.Title>No projects yet</EmptyState.Title>
  <EmptyState.Description>Start one from a template.</EmptyState.Description>
  <EmptyState.Actions><Button>New project</Button></EmptyState.Actions>
</EmptyState>
```

| Part | Props | Notes |
| --- | --- | --- |
| EmptyState | variant: page, inline | page centers everything in a dashed card; inline sits in a row for lists and search |
| EmptyState.Icon | Native div props | Decorative taped sticky note, hidden from assistive technology |
| EmptyState.Title | asChild | An h3 by default; pass your own heading level with asChild |
| EmptyState.Description | Native p props | Pencil text |
| EmptyState.Actions | Native div props | Wraps buttons |

Design approved 24 December 2026 (deferred designs, batch 1): a dashed card edge, the icon on a yellow sticky note tilted with a strip of tape, and the title in the hand font.
