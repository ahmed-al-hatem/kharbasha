import { ButtonGroup } from "../packages/ui/src/components/button-group";
import { Button } from "../packages/ui/src/components/button";
export default function ButtonGroupExample() {
  return (
    <div className="flex flex-wrap gap-4 items-start">
      <ButtonGroup aria-label="Draft" size="sm">
        <Button size="sm">Save</Button>
        <Button size="sm" disabled>
          Undo
        </Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Notes" variant="joined">
        <Button variant="secondary">Edit</Button>
        <Button>Send</Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Changes" orientation="vertical" size="lg">
        <Button variant="secondary">Compare</Button>
        <Button variant="secondary">Review</Button>
      </ButtonGroup>
    </div>
  );
}
