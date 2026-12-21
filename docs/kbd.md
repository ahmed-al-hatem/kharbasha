# Kbd · FR-113

```tsx
import { Kbd, KbdGroup } from "@kharbasha/ui/components/kbd";

<KbdGroup>
  <Kbd>Ctrl</Kbd>+<Kbd>K</Kbd>
</KbdGroup>;
```

| Prop                              | Values                             | Default                        |
| --------------------------------- | ---------------------------------- | ------------------------------ |
| variant                           | key, flat                          | key                            |
| size                              | sm, md, lg                         | md                             |
| dir                               | ltr, rtl, auto                     | auto for Kbd, ltr for KbdGroup |
| asChild                           | Render one element in place of kbd | false                          |
| className, ref, native attributes | HTML kbd or group span             | inherited                      |

Kbd describes input without registering a shortcut or creating a focus target. Use KbdGroup to keep Latin shortcut order consistent in an RTL paragraph. Include a readable key name for unfamiliar symbols.
