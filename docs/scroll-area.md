# Scroll Area · FR-135

Keep long content inside a named viewport. Set the height when scrolling vertically.

```tsx
<ScrollArea label="Chapters" className="h-24">{chapters}</ScrollArea>
```

| Prop | Values | Behavior |
| --- | --- | --- |
| label | string | Required accessible name. |
| orientation | vertical, horizontal, both | Defaults to vertical. |
| type | auto, always, hover, scroll | Auto shows a bar on overflow. |
| variant | paper, plain | Paper adds a surface. |
| size | sm, md, lg | Text scale, default md. |
| viewportProps | viewport attributes | Pass a ref or onScroll here for scrolling. |
| dir, ref, className | root props | Attach to the outer frame. |

Tab to the viewport. Use native arrow keys, Page Up, Page Down, Home and End. Give each viewport a unique label. Allow touch panning within the content.
