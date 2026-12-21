import { Table } from "../packages/ui/src/components/table";
export default function TableExample() {
  return (
    <div className="grid min-w-0 gap-4">
      {(["sm", "md", "lg"] as const).map((size) => (
        <Table
          key={size}
          variant={size === "sm" ? "plain" : "paper"}
          size={size}
        >
          <Table.Caption>Notebook · {size}</Table.Caption>
          <Table.Header>
            <Table.Row>
              <Table.Head>Section</Table.Head>
              <Table.Head>Pages</Table.Head>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            <Table.Row>
              <Table.Head scope="row">Sketches</Table.Head>
              <Table.Cell>12</Table.Cell>
            </Table.Row>
            <Table.Row>
              <Table.Head scope="row">Notes</Table.Head>
              <Table.Cell>24</Table.Cell>
            </Table.Row>
          </Table.Body>
        </Table>
      ))}
    </div>
  );
}
