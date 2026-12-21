# Dropdown Menu · FR-068

```tsx
import { DropdownMenu, Button } from "@kharbasha/ui";

<DropdownMenu>
  <DropdownMenu.Trigger asChild>
    <Button variant="secondary">Options</Button>
  </DropdownMenu.Trigger>
  <DropdownMenu.Content>
    <DropdownMenu.Label>Page</DropdownMenu.Label>
    <DropdownMenu.Item onSelect={rename}>
      Rename <DropdownMenu.Shortcut>⌘R</DropdownMenu.Shortcut>
    </DropdownMenu.Item>
    <DropdownMenu.Item disabled>Share</DropdownMenu.Item>
    <DropdownMenu.Separator />
    <DropdownMenu.CheckboxItem checked={grid} onCheckedChange={setGrid}>Show grid</DropdownMenu.CheckboxItem>
    <DropdownMenu.RadioGroup value={ink} onValueChange={setInk}>
      <DropdownMenu.RadioItem value="blue">Blue</DropdownMenu.RadioItem>
    </DropdownMenu.RadioGroup>
    <DropdownMenu.Sub>
      <DropdownMenu.SubTrigger>Export</DropdownMenu.SubTrigger>
      <DropdownMenu.SubContent>
        <DropdownMenu.Item>PDF</DropdownMenu.Item>
      </DropdownMenu.SubContent>
    </DropdownMenu.Sub>
    <DropdownMenu.Item destructive>Delete</DropdownMenu.Item>
  </DropdownMenu.Content>
</DropdownMenu>
```

| Part | Prop | Values | Default |
| --- | --- | --- | --- |
| DropdownMenu | open, defaultOpen, onOpenChange, modal | Popup state | Unset, modal |
| DropdownMenu | dir | ltr or rtl, defaults to DirectionProvider | Provider |
| DropdownMenu.Trigger | asChild | Slot your own Button | false |
| DropdownMenu.Content, SubContent | variant (paper, note), size (sm, md, lg) | Panel appearance | paper, md |
| DropdownMenu.Content | side, align, sideOffset, portalContainer | Placement | bottom, start, 6 |
| DropdownMenu.Item | onSelect, disabled, destructive, textValue | Action | Unset |
| DropdownMenu.CheckboxItem | checked, onCheckedChange | Toggle item | Unset |
| DropdownMenu.RadioGroup / RadioItem | value, onValueChange / value | Single choice | Unset |
| DropdownMenu.Label, Separator, Group, Shortcut | Structure parts | | |
| DropdownMenu.Sub, SubTrigger | open, onOpenChange | Nested menu | Unset |

Built on Radix Dropdown Menu with `menu`, `menuitem`, `menuitemcheckbox` and `menuitemradio` roles. Enter, Space or Arrow Down opens the menu and focuses the first item. Arrow keys move with roving focus and skip disabled items, Home and End jump, typing a letter moves to a match, Enter and Space select, Escape closes. Focus returns to the trigger. Submenus open toward the inline end: Arrow Right in LTR and Arrow Left in RTL. Shortcuts render LTR and are not announced as keys; wire them separately.

No direct reference exists. The panel reuses the Menubar paper panel and item style. Highlighted items take the primary marker with an underline, destructive items take the destructive fill, checked items are bold with a check or dot and separators are dashed pencil lines.
