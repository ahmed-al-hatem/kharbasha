# Typography · FR-113

```tsx
import { Typography } from "@kharbasha/ui/components/typography";

<Typography variant="chapter" lang="ar" dir="rtl">
  الفهرس
</Typography>;
```

| Prop                              | Values                                                  | Default       |
| --------------------------------- | ------------------------------------------------------- | ------------- |
| variant                           | hero, chapter, title, lead, body, caption, marker, code | body          |
| size                              | sm, md, lg                                              | variant scale |
| asChild                           | Render one slotted element                              | false         |
| className, ref, native attributes | HTML element                                            | inherited     |

Hero, chapter and title map to h1, h2 and h3. Lead and body render paragraphs. Caption, marker and code render small, mark and code. Use asChild to maintain the document heading order. Keep Latin code in its own directional context. Keyboard behavior follows the element.
