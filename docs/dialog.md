# Dialog · FR-067

Use a short title and a visible close action. The panel includes its portal and backdrop.

```tsx
<Dialog>
  <Dialog.Trigger>Read note</Dialog.Trigger>
  <Dialog.Content variant="paper" size="md">
    <Dialog.Title>Meeting notes</Dialog.Title>
    <Dialog.Description>Saved in your notebook.</Dialog.Description>
    <Dialog.Close>Done</Dialog.Close>
  </Dialog.Content>
</Dialog>
```

| Part | Props | Behavior |
| --- | --- | --- |
| Dialog or Dialog.Root | open, defaultOpen, onOpenChange, modal | Controlled or uncontrolled. Modal by default. |
| Trigger, Close | asChild, disabled, ref, button props | Compose a Button with asChild. |
| Content | variant (paper or note), size (sm, md, lg), dir, portalContainer, overlayClassName, className, ref | Paper and md by default. Size changes padding. Supports Radix dismissal handlers. |
| Title, Description | asChild, className, ref, native props | Supply an accessible name and summary. |

Enter or Space activates the trigger. Tab stays inside a modal. Escape closes and returns focus. Open and closed states use data-state. Keep the close label localized. During submission, place a busy state on the submitting action.

On mobile widths below the paper-560 breakpoint the default adaptive presentation becomes a bottom drawer. Pass presentation="dialog" to keep the centered panel or swipeToClose={false} to disable the gesture. Content with asChild omits the handle.
