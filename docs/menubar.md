# Menubar · FR-123

Group application commands by purpose.

```tsx
<Menubar aria-label="Editor">
  <Menubar.Menu value="file">
    <Menubar.Trigger>File</Menubar.Trigger>
    <Menubar.Content><Menubar.Item onSelect={save}>Save</Menubar.Item></Menubar.Content>
  </Menubar.Menu>
</Menubar>
```

| Part | Props | Behavior |
| --- | --- | --- |
| Root | value, defaultValue, onValueChange, dir, loop, variant (paper or note), size (sm, md, lg) | Defaults to medium paper. Name the application commands via aria-label. |
| Menu, Trigger | value on Menu, disabled on Trigger | Each menu owns its trigger. |
| Content, SubContent | portalContainer, avoidCollisions, sideOffset | Portaled menus fit the available space. |
| Item | onSelect, disabled, textValue | Supply textValue for non-text commands. |
| Sub, SubTrigger | open, defaultOpen, onOpenChange on Sub | Nested menu with a mirrored arrow. |

Use horizontal arrows between menus, vertical arrows among items, letters for typeahead and Enter to select. Escape closes and restores focus. All visual parts accept className and ref.
