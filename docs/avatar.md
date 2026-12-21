# Avatar · FR-065

A noninteractive portrait with a stable footprint. Keep initials short. When a name is printed next to the portrait, mark the whole avatar decorative with `aria-hidden`.

```tsx
import { Avatar } from "@kharbasha/ui";

<Avatar variant="info" size="md" role="img" aria-label="أحمد الحاتم">
  <Avatar.Image src="/ahmad.jpg" alt="" />
  <Avatar.Fallback>أح</Avatar.Fallback>
</Avatar>
```

| Part | Prop | Contract |
| --- | --- | --- |
| Avatar or Avatar.Root | variant | default (neutral paper), accent, info |
| Root | size | sm, md (default), lg |
| Image | src, alt | Image URL and required alternative text. Use an empty string when the root provides the accessible name |
| Image | onLoadingStatusChange | Receives idle, loading, loaded or error from Radix |
| Fallback | delayMs | Optional delay before rendering initials. By default they appear immediately during loading and on failure |
| All | ref, className, asChild | Native attributes and React 19 refs for the underlying span, img or fallback span |

The circular crop and bold initials follow the illustrated avatar. The derived sizes use spacing steps 9, 11 and 14, with text sizes closest to the illustrated letter-to-diameter ratio. Neutral paper uses faint with ink. Both color variants reuse paired note tokens. For a clickable profile, place the avatar in an accessible link or button. It has no keyboard handler of its own.
