# Resizable · FR-135

```tsx
import { Resizable } from "@kharbasha/ui";

<Resizable className="h-72">
  <Resizable.Panel defaultSize="30%" minSize="20%" collapsible>Files</Resizable.Panel>
  <Resizable.Handle aria-label="Resize the file list" />
  <Resizable.Panel>Editor</Resizable.Panel>
</Resizable>
```

| Part | Props | Notes |
| --- | --- | --- |
| Resizable (ResizablePanelGroup) | orientation, defaultLayout, onLayoutChanged, disabled, dir | `horizontal` by default |
| Resizable.Panel | defaultSize, minSize, maxSize, collapsible, collapsedSize, id | Sizes as `"30%"`, or a number in pixels |
| Resizable.Handle | withHandle, disabled, aria-label | Paper grip on by default |
| useResizableLayout | id, storage | Saves sizes between visits |

Built on react-resizable-panels. The handle is a focusable separator: the arrow keys move it, Home and End push it to either limit, and Enter collapses a collapsible panel.

RTL: side by side panels always run left to right in source order, because the library measures drags from left to right. Panel content keeps the page direction. In Arabic, put the panel you want on the right last.

Design approved 24 December 2026 (deferred designs, batch 5).
