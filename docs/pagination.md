# Pagination · FR-130

```tsx
import { Pagination } from "@kharbasha/ui";

<Pagination>
  <Pagination.Content>
    <Pagination.Item><Pagination.Previous href="?page=1" /></Pagination.Item>
    <Pagination.Item><Pagination.Link href="?page=2" isActive>2</Pagination.Link></Pagination.Item>
    <Pagination.Item><Pagination.Ellipsis /></Pagination.Item>
    <Pagination.Item><Pagination.Next href="?page=3" /></Pagination.Item>
  </Pagination.Content>
</Pagination>
```

| Part | Props | Notes |
| --- | --- | --- |
| Pagination | Native nav props | Labelled "Pagination" through LocaleProvider |
| Pagination.Link | href, isActive, disabled, asChild | isActive sets aria-current="page"; disabled removes href and sets aria-disabled |
| Pagination.Previous, Pagination.Next | iconOnly, children | Translated text with a chevron that mirrors in right-to-left; iconOnly keeps a translated aria-label |
| Pagination.Ellipsis | Native span props | Announces "More pages" |

Use `asChild` to render your router's link. For phones, show Previous and Next with `iconOnly` around a "Page 3 of 12" line.

Design approved 24 December 2026 (deferred designs, batch 1): the current page is a marker note tilted slightly, other pages get a dashed outline on hover, and the edges are small paper buttons.
