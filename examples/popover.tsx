"use client";
import { Settings2 } from "lucide-react";
import { Popover } from "../packages/ui/src/components/popover";
import { Button } from "../packages/ui/src/components/button";
import { Field } from "../packages/ui/src/components/field";
import { Input } from "../packages/ui/src/components/input";
import { Icon } from "../packages/ui/src/components/icon";

export default function PopoverExample() {
  return (
    <Popover>
      <Popover.Trigger asChild>
        <Button variant="secondary" size="sm">
          <Icon icon={Settings2} />
          Dimensions
        </Button>
      </Popover.Trigger>
      <Popover.Content arrow aria-label="Dimensions" className="grid w-72 gap-3">
        <p className="m-0 pe-10 font-hand text-xl font-bold">Dimensions</p>
        <div className="grid grid-cols-2 gap-3">
          <Field>
            <Field.Label size="sm">Width</Field.Label>
            <Field.Control>
              <Input defaultValue="320px" dir="ltr" />
            </Field.Control>
          </Field>
          <Field>
            <Field.Label size="sm">Height</Field.Label>
            <Field.Control>
              <Input defaultValue="auto" dir="ltr" />
            </Field.Control>
          </Field>
        </div>
        <Popover.Close />
      </Popover.Content>
    </Popover>
  );
}
