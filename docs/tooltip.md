# Tooltip · FR-069

Group related hints under one provider. Use a short optional description and keep essential instructions visible on touch screens.

```tsx
<Tooltip.Provider>
  <Tooltip>
    <Tooltip.Trigger>Save</Tooltip.Trigger>
    <Tooltip.Content variant="note" size="md">Store on this device</Tooltip.Content>
  </Tooltip>
</Tooltip.Provider>
```

| Part | Props | Behavior |
| --- | --- | --- |
| Provider | delayDuration, skipDelayDuration | Shares hover timing across triggers. Required above the root. |
| Tooltip or Tooltip.Root | open, defaultOpen, onOpenChange, delayDuration | Controlled or uncontrolled visibility. |
| Trigger | asChild, className, ref, button props | Focus or hover opens the caption. |
| Content | variant (note or paper), size (sm, md, lg), side, align, dir, portalContainer, className, ref | Defaults to note and md. Radix positions portaled content. |

Tab opens the hint on focus. Escape dismisses it without moving focus. Hover may use delayed-open, while focus uses instant-open. Keep links and buttons outside the hint. A disabled trigger cannot receive keyboard focus.
