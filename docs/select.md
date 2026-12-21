# Select · FR-063

```tsx
import { Select, Label } from "@kharbasha/ui";

<Label htmlFor="paper">Paper</Label>
<Select name="paper" defaultValue="grid">
  <Select.Trigger id="paper" placeholder="Choose a paper" />
  <Select.Content>
    <Select.Group>
      <Select.Label>Ruled</Select.Label>
      <Select.Item value="grid">Squared</Select.Item>
      <Select.Item value="lined" disabled>Lined</Select.Item>
    </Select.Group>
    <Select.Separator />
    <Select.Item value="plain">Plain</Select.Item>
  </Select.Content>
</Select>
```

| Part | Prop | Values | Default |
| --- | --- | --- | --- |
| Select | value, defaultValue, onValueChange | Controlled or initial value | Unset |
| Select | open, defaultOpen, onOpenChange | Controlled or initial popup state | Unset |
| Select | name, required, form, disabled | Native form behavior through a hidden select | Unset |
| Select | invalid, loading | Passed to the trigger; loading also disables | Unset |
| Select | dir | ltr or rtl, defaults to DirectionProvider | Provider |
| Select.Trigger | variant (paper, compact), size (sm, md, lg) | Field appearance | paper, md |
| Select.Trigger | placeholder, invalid, loading | Override the root state | Unset |
| Select.Content | position (popper, item-aligned), sideOffset, portalContainer | Popup placement | popper, 6 |
| Select.Item | value, disabled | Option | Unset |
| Select.Group, Select.Label, Select.Separator | Grouping parts | | |

Built on Radix Select with the `combobox` and `listbox` roles. Enter, Space or the arrow keys open the list. Arrow keys, Home and End move between enabled options, typing jumps to a match, Enter selects and Escape closes without changing the value. Focus returns to the trigger. A hidden native select submits the value.

No direct reference exists. The trigger shares the Input outline, shadow and state styles. The list uses the Menubar paper panel: highlighted options take the primary marker with an underline, the selected option is bold with a check and separators are dashed pencil lines.
