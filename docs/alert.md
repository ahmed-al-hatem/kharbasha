# Alert · FR-111

```tsx
import { Alert } from "@kharbasha/ui/components/alert";

<Alert variant="success">
  <Alert.Title>Saved</Alert.Title>
  <Alert.Description>Your journal is up to date.</Alert.Description>
</Alert>;
```

| Prop                              | Values                        | Default                           |
| --------------------------------- | ----------------------------- | --------------------------------- |
| variant                           | info, success, warning, error | info                              |
| size                              | sm, md, lg                    | md                                |
| role                              | Native ARIA role              | alert for error, status otherwise |
| className, ref, native attributes | HTML div                      | inherited                         |

Include the severity in the message. Icons are decorative. Use role="note" for static copy. Update the content of an existing live region for asynchronous announcements. An optional action follows the message and receives focus with Tab. The containing alert never moves focus.
