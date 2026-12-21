# Spinner · FR-072

```tsx
import { Spinner, Button } from "@kharbasha/ui";

<Spinner />
<Spinner size="lg" tone="link" label="Syncing notebook" />
<Spinner decorative />
<Button loading loadingText="Saving…">Save</Button>
```

| Prop | Values | Default |
| --- | --- | --- |
| size | sm, md, lg (icon sizes) | md |
| tone | current, ink, muted, link | current |
| label | Accessible name | Localized "Loading" |
| decorative | Hides the spinner from assistive technology | false |
| ref, className and native span props | Forwarded | Unset |

The spinner is a `status` region with a localized name from LocaleProvider ("Loading", "جارٍ التحميل"). Use `decorative` when nearby text already explains the wait, as Button does with `loading`. The rotation stops under reduced motion and the scribbled ring stays visible.

No direct reference exists. A hand-drawn, slightly open pencil ring with a bold stroke uses `currentColor`, so it inherits ink from its context. Button shows it next to `loadingText` or on its own while busy.
