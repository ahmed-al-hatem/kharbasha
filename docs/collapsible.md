# Collapsible · FR-133

Reveal optional details without removing the trigger.

```tsx
<Collapsible defaultOpen><Collapsible.Trigger>What is a token?</Collapsible.Trigger><Collapsible.Content>A reusable design value.</Collapsible.Content></Collapsible>
```

| Part | Props | Behavior |
| --- | --- | --- |
| Root | open, defaultOpen, onOpenChange, disabled, variant (paper, note), size (sm, md, lg) | Defaults to medium paper. Use a default for uncontrolled state. |
| Trigger | asChild, children | A button with a plus or a minus and an expanded state. |
| Content | forceMount, children | Linked panel. Manage hidden state when forcing a mount. |

Press Enter or Space to toggle. Avoid links inside triggers. All visual parts accept className and ref.
