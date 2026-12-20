# Badge · FR-065

```tsx
import { Badge } from "@kharbasha/ui/components/badge";

<Badge variant="success" dir="rtl">
  جاهز
</Badge>;
```

| Prop                              | Values                                                       | Default   |
| --------------------------------- | ------------------------------------------------------------ | --------- |
| variant                           | default, outline, success, warning, info, error, destructive | default   |
| size                              | sm, md, lg                                                   | md        |
| asChild                           | boolean, e.g. slot a time element                            | false     |
| className, ref, native attributes | HTML span                                                    | inherited |

Use a short status label alongside any icon. A badge is static and has no keyboard commands. Use a button for an action. Apply destructive for an urgent stamp and error for an explanatory label.
