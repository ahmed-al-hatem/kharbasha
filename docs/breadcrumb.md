# Breadcrumb · FR-130

Show the current location and offer a short route to its ancestors.

```tsx
<Breadcrumb aria-label="Location">
  <Breadcrumb.List>
    <Breadcrumb.Item>
      <Breadcrumb.Link href="/">Home</Breadcrumb.Link>
      <Breadcrumb.Separator />
    </Breadcrumb.Item>
    <Breadcrumb.Item><Breadcrumb.Page>Sketches</Breadcrumb.Page></Breadcrumb.Item>
  </Breadcrumb.List>
</Breadcrumb>
```

| Part | Props | Behavior |
| --- | --- | --- |
| Root | aria-label, dir, variant (paper or note), size (sm, md, lg) | Localize the landmark name. The default is medium paper. |
| List, Item | native ol and li props | Wrap long paths. |
| Link | href, asChild | Render an anchor or router link. |
| Separator | children | Decorative separator inside the preceding item. The default icon mirrors in RTL. |
| Page | children | Set aria-current to page. |

Use Tab to visit ancestors and Enter to navigate. Keep the last item as text. All parts accept className and ref.
