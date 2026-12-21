# Input OTP · FR-103

```tsx
import { InputOTP } from "@kharbasha/ui";

<InputOTP aria-label="Verification code" name="code" required />;
```

| Prop                                       | Values                          | Default |
| ------------------------------------------ | ------------------------------- | ------- |
| variant                                    | paper, marker                   | paper   |
| size                                       | sm, md, lg                      | md      |
| maxLength                                  | Integer cell count from 1 to 12 | 6       |
| value, defaultValue                        | Digit string                    | Unset   |
| onValueChange                              | Receives normalized digits      | Unset   |
| invalid, disabled, loading, readOnly       | boolean                         | false   |
| className                                  | Wrapper utility overrides       | Unset   |
| ref, name, required, form and native props | Native text input               | Unset   |

Use an external label or aria-label. Tab focuses a single field. Arrow keys, Backspace and selection use native text editing. Paste a full code to replace an existing one. Arabic and Persian digits normalize to ASCII while preserving leading zeros. The sequence stays LTR inside RTL layouts. The native pattern validates completeness and form reset restores the uncontrolled default. Provide a translated error via aria-describedby when invalid.
