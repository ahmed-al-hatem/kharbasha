# Card · FR-064

```tsx
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@kharbasha/ui/components/card";

<Card variant="note" dir="rtl">
  <CardHeader>
    <CardTitle asChild>
      <h2>مسوداتي</h2>
    </CardTitle>
    <CardDescription>آخر تعديل اليوم</CardDescription>
  </CardHeader>
  <CardContent>خطة الأسبوع</CardContent>
  <CardFooter>٣ عناصر</CardFooter>
</Card>;
```

| Prop                              | Values                                           | Default                              |
| --------------------------------- | ------------------------------------------------ | ------------------------------------ |
| variant                           | default (paper), note (yellow), outline (dashed) | default                              |
| size                              | sm, md, lg                                       | md                                   |
| asChild                           | boolean on Card and CardTitle                    | false                                |
| className, ref, native attributes | underlying HTML element                          | div, h3 for title, p for description |

Static paper has no tab stop. For a single action use `<Card asChild><button type="button">Preview</button></Card>`. Native buttons support Space and Enter. Links support Enter. Keep nested controls outside clickable cards. Use the child’s native disabled attribute while busy, set aria-busy, and supply translated progress text. Hover lift and pressed motion respect reduced motion. Native focus outlines and aria-current, aria-pressed and aria-invalid styles follow the actual element.
