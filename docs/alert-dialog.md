# Alert Dialog · FR-120

```tsx
import { AlertDialog } from "@kharbasha/ui";

<AlertDialog>
  <AlertDialog.Trigger>Delete page</AlertDialog.Trigger>
  <AlertDialog.Content stamp="Cannot be undone">
    <AlertDialog.Title>Delete “Landing page”?</AlertDialog.Title>
    <AlertDialog.Description>The page and its comments go away for everyone.</AlertDialog.Description>
    <AlertDialog.Footer>
      <AlertDialog.Cancel>Cancel</AlertDialog.Cancel>
      <AlertDialog.Action onClick={remove}>Delete page</AlertDialog.Action>
    </AlertDialog.Footer>
  </AlertDialog.Content>
</AlertDialog>
```

| Part | Props | Notes |
| --- | --- | --- |
| AlertDialog.Content | stamp, portalContainer, overlayClassName | Dialog panel and backdrop; the optional stamp is decorative |
| AlertDialog.Action | destructive (true) | A small destructive button; set `destructive={false}` for a primary one |
| AlertDialog.Cancel | Native button props | A small secondary button that receives focus first |

Built on Radix Alert Dialog: role `alertdialog`, focus trapped and starting on Cancel, Escape cancels, and a click on the backdrop does nothing. Use it only for actions that cannot be undone; use Dialog for everything else.

Design approved 24 December 2026 (deferred designs, batch 2).
