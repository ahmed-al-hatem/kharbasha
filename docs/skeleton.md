# Skeleton · FR-072

```tsx
import { Skeleton, Spinner } from "@kharbasha/ui";

<section aria-label="Author" aria-busy={loading}>
  <Spinner size="sm" label="Loading author" />
  <Skeleton shape="circle" />
  <Skeleton className="w-1/2" />
  <Skeleton shape="block" />
</section>
```

| Prop | Values | Default |
| --- | --- | --- |
| shape | text, block, circle | text |
| ref, className and native span props | Forwarded; size with width and height utilities | Unset |

Skeletons are decorative and always `aria-hidden`. Mark the loading region with `aria-busy` and announce progress once with a Spinner or status text. Swap the skeletons for content in place so focus order does not jump.

No direct reference exists. Shapes are muted paper with a dashed pencil outline and faint diagonal hatching that slowly slides, like a sketch waiting to be inked. The hatching stops under reduced motion.
