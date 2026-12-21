# Table · FR-110

```tsx
import { Table } from "@kharbasha/ui/components/table";

<Table>
  <Table.Caption>Pages</Table.Caption>
  <Table.Body>
    <Table.Row>
      <Table.Head scope="row">Journal</Table.Head>
      <Table.Cell>12</Table.Cell>
    </Table.Row>
  </Table.Body>
</Table>;
```

| Prop                              | Values                                           | Default   |
| --------------------------------- | ------------------------------------------------ | --------- |
| variant                           | paper, plain                                     | paper     |
| size                              | sm, md, lg                                       | md        |
| scrollLabel                       | Localized accessible name for keyboard scrolling | omitted   |
| className, ref, native attributes | HTML table                                       | inherited |
| Table.Head scope                  | col, row, colgroup, rowgroup                     | col       |

Compose Caption, Header, Body, Footer, Row, Head and Cell. Name each table with Caption. For a wide table set scrollLabel, then use Tab to focus its region and arrow keys to scroll. Use row headers for labels. Sorting and selection are outside this basic table.
