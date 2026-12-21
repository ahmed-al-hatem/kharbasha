# Drawer · FR-121

Use the bottom drawer for brief tasks and keep the dismissal action visible.

```tsx
<Drawer>
  <Drawer.Trigger>Share</Drawer.Trigger>
  <Drawer.Content>
    <Drawer.Title>Share a note</Drawer.Title>
    <Drawer.Description>Choose a destination.</Drawer.Description>
    <Drawer.Close>Done</Drawer.Close>
  </Drawer.Content>
</Drawer>
```

| Part | Props | Behavior |
| --- | --- | --- |
| Root | open, defaultOpen, onOpenChange, modal | Controlled and uncontrolled Radix Dialog state. |
| Content | swipeToClose, variant, size | Swipe enabled by default. Paper or note, sm, md or lg padding. |
| Content | ref, className, dir, portalContainer | Includes backdrop and portal. Slotted content omits the handle. |
| Trigger, Close | asChild, disabled | Compose with a button. |
| Title, Description | native props | Accessible name and instructions. |

Enter and Space open the drawer. Tab cycles inside the modal. Escape closes and returns focus. Swiping down by more than one handle height dismisses the drawer. Touch scrolling elsewhere remains native.
