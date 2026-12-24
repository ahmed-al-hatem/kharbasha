"use client";
import { Sheet } from "../packages/ui/src/components/sheet";
import { Button } from "../packages/ui/src/components/button";
import { Field } from "../packages/ui/src/components/field";
import { Input } from "../packages/ui/src/components/input";

export default function SheetExample() {
  return (
    <div className="flex flex-wrap gap-3">
      {(["end", "start", "bottom"] as const).map((side) => (
        <Sheet key={side}>
          <Sheet.Trigger asChild>
            <Button variant="secondary" size="sm">
              Open from {side}
            </Button>
          </Sheet.Trigger>
          <Sheet.Content side={side}>
            <Sheet.Header>
              <Sheet.Title>Edit profile</Sheet.Title>
              <Sheet.Description>Changes save when you press Save.</Sheet.Description>
            </Sheet.Header>
            <Field>
              <Field.Label>Display name</Field.Label>
              <Field.Control>
                <Input defaultValue="Ahmad" />
              </Field.Control>
            </Field>
            <Sheet.Footer>
              <Sheet.Close asChild>
                <Button variant="secondary" size="sm">Cancel</Button>
              </Sheet.Close>
              <Sheet.Close asChild>
                <Button size="sm">Save</Button>
              </Sheet.Close>
            </Sheet.Footer>
          </Sheet.Content>
        </Sheet>
      ))}
    </div>
  );
}
