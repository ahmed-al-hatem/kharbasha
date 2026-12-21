# Navigation Menu · FR-131

Use for primary links and groups of related pages.

```tsx
<NavigationMenu aria-label="Main">
  <NavigationMenu.List>
    <NavigationMenu.Item><NavigationMenu.Link href="/" active>Home</NavigationMenu.Link></NavigationMenu.Item>
    <NavigationMenu.Item>
      <NavigationMenu.Trigger>More</NavigationMenu.Trigger>
      <NavigationMenu.Content><NavigationMenu.Link href="/docs">Docs</NavigationMenu.Link></NavigationMenu.Content>
    </NavigationMenu.Item>
  </NavigationMenu.List>
</NavigationMenu>
```

| Part | Props | Behavior |
| --- | --- | --- |
| Root | value, defaultValue, onValueChange, dir, orientation, aria-label, variant (paper or note), size (sm, md, lg) | Defaults to medium horizontal paper. Give each landmark a unique name. |
| List, Item | children, item value | Wrap related links and triggers. |
| Trigger, Content | disabled on trigger, forceMount on content | Open the corresponding inline disclosure. |
| Link | href, asChild, active | Active marks the current page. |

Tab visits links and triggers. Enter expands a trigger, Down enters its content and Escape restores focus. Visual parts accept className and ref.
