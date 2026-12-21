# Aspect Ratio · FR-135

Reserve space for a product scene before its image loads.

```tsx
<AspectRatio ratio={16/10}><img src="/desk.webp" alt="Two connected displays" /></AspectRatio>
```

| Prop | Values | Behavior |
| --- | --- | --- |
| ratio | positive number | Width divided by height. Defaults to 16/10. |
| fit | cover, contain | Crops or letterboxes the direct image or video child. |
| variant | scene, plain | Scene adds paper, border and shadow. |
| size | sm, md, lg | Inner text scale, default md. |
| asChild, ref, className | Radix root props | Apply to the inner frame. |

Keyboard interaction belongs to the children. Keep alternative text on informative images and inset any links to avoid clipping their focus rings.
