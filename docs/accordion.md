# Accordion · FR-133

Choose single for one panel or multiple for an array of open panels.

```tsx
<Accordion type="single" collapsible defaultValue="first"><Accordion.Item value="first"><Accordion.Trigger>What is a token?</Accordion.Trigger><Accordion.Content>A reusable design value.</Accordion.Content></Accordion.Item><Accordion.Item value="second" disabled><Accordion.Trigger>Unavailable</Accordion.Trigger><Accordion.Content>Later</Accordion.Content></Accordion.Item></Accordion>
```

| Part | Props | Behavior |
| --- | --- | --- |
| Root | type, collapsible, defaultValue, value, onValueChange, disabled, variant (paper, note), size (sm, md, lg) | Defaults to medium paper. Use a default for uncontrolled state. |
| Item | value, disabled | Use a unique string for each disclosure. |
| Trigger | asChild, children | A button with a plus or a minus and an expanded state. |
| Content | forceMount, children | Linked panel. Manage hidden state when forcing a mount. |

Press Enter or Space to toggle. Use Up, Down, Home and End to move among enabled headers. Use horizontal orientation for an inline row with directional navigation. Avoid links inside triggers. All visual parts accept className and ref.
