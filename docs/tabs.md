# Tabs · FR-070

Use a labeled list and match each trigger value to its panel.

```tsx
<Tabs defaultValue="preview" variant="note" size="md">
  <Tabs.List aria-label="Example">
    <Tabs.Trigger value="preview">Preview</Tabs.Trigger>
    <Tabs.Trigger value="source">Code</Tabs.Trigger>
  </Tabs.List>
  <Tabs.Content value="preview">Preview goes here</Tabs.Content>
  <Tabs.Content value="source">Source goes here</Tabs.Content>
</Tabs>
```

| Part | Props | Behavior |
| --- | --- | --- |
| Tabs or Tabs.Root | value, defaultValue, onValueChange, orientation, dir, activationMode, variant (paper or note), size (sm, md, lg) | Defaults to horizontal, automatic, paper and md. Size controls typography. |
| List | aria-label, loop | Name the group in the page language. |
| Trigger | value, disabled, asChild | Active tab has a raised surface and underline. Disabled tabs are skipped. |
| Content | value, forceMount | Associated panel. If force-mounted, manage inactive visibility. |

All parts accept className, ref and native attributes. Arrow keys follow orientation and direction. Home and End jump to the first and last available tabs. In manual mode press Enter or Space to activate. Keep keyboard focus visibly distinct from selection.
