# Label · FR-061

```tsx
import { Label } from "@kharbasha/ui";

<Label htmlFor="title" required>Title</Label>
<Input id="title" required />
<Label htmlFor="archive" size="sm" disabled>Archive</Label>
```

| Prop | Values | Default |
| --- | --- | --- |
| size | sm, md, lg | md |
| required | Shows a decorative asterisk hidden from assistive technology | false |
| disabled | Mutes the label and sets data-disabled | false |
| htmlFor, ref, className and native props | Forwarded to label | Unset |

Built on the Radix Label primitive, so clicking the text focuses its control and double clicks do not select text. Keep `required` on the control itself: the asterisk is visual only. Connect descriptions and errors with `aria-describedby` on the control.

No direct reference exists. The label uses the body text family in semibold ink, with the destructive ink for the required mark. A following disabled control mutes the label automatically.
