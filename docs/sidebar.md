# Sidebar · FR-132

Place the disclosure in an aside with a labelled navigation list. With no initial value it collapses at the paper-900 breakpoint and expands when the viewport grows.

```tsx
<Sidebar>
  <Sidebar.Trigger>Contents</Sidebar.Trigger>
  <Sidebar.Content><a href="/">Home</a></Sidebar.Content>
</Sidebar>
```

| Part | Props | Behavior |
| --- | --- | --- |
| Sidebar | open, onOpenChange | Parent controls visibility. |
| Sidebar | defaultOpen | Explicit initial values disable automatic breakpoint changes. |
| Sidebar | variant, size | Paper or note with sm, md or lg padding and type scale. |
| Sidebar.Trigger | disabled, asChild | Button with linked expanded state. |
| Sidebar.Content | asChild, forceMount | Holds links and headings. |
| All | ref, className | Normal Radix attributes. |

Enter or Space toggles the disclosure. Tab moves through visible links. Use aria-current on the current page.
