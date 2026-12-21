"use client";
import { useState } from "react";
import { MoreHorizontal } from "lucide-react";
import { DropdownMenu } from "../packages/ui/src/components/dropdown-menu";
import { Button } from "../packages/ui/src/components/button";
import { Icon } from "../packages/ui/src/components/icon";

export default function DropdownMenuExample() {
  const [grid, setGrid] = useState(true);
  const [margin, setMargin] = useState(false);
  const [ink, setInk] = useState("blue");
  const [last, setLast] = useState("Nothing yet");
  return (
    <div className="grid justify-items-start gap-4">
      <DropdownMenu>
        <DropdownMenu.Trigger asChild>
          <Button variant="secondary">
            Page options
            <Icon icon={MoreHorizontal} />
          </Button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Label>Notebook page</DropdownMenu.Label>
          <DropdownMenu.Item onSelect={() => setLast("Renamed")}>
            Rename
            <DropdownMenu.Shortcut>⌘R</DropdownMenu.Shortcut>
          </DropdownMenu.Item>
          <DropdownMenu.Item onSelect={() => setLast("Duplicated")}>
            Duplicate
            <DropdownMenu.Shortcut>⌘D</DropdownMenu.Shortcut>
          </DropdownMenu.Item>
          <DropdownMenu.Item disabled>Share (offline)</DropdownMenu.Item>
          <DropdownMenu.Separator />
          <DropdownMenu.CheckboxItem checked={grid} onCheckedChange={setGrid}>
            Show grid
          </DropdownMenu.CheckboxItem>
          <DropdownMenu.CheckboxItem checked={margin} onCheckedChange={setMargin}>
            Red margin
          </DropdownMenu.CheckboxItem>
          <DropdownMenu.Separator />
          <DropdownMenu.Label>Ink</DropdownMenu.Label>
          <DropdownMenu.RadioGroup value={ink} onValueChange={setInk}>
            <DropdownMenu.RadioItem value="blue">Blue</DropdownMenu.RadioItem>
            <DropdownMenu.RadioItem value="black">Black</DropdownMenu.RadioItem>
            <DropdownMenu.RadioItem value="pencil">Pencil</DropdownMenu.RadioItem>
          </DropdownMenu.RadioGroup>
          <DropdownMenu.Separator />
          <DropdownMenu.Sub>
            <DropdownMenu.SubTrigger>Export as</DropdownMenu.SubTrigger>
            <DropdownMenu.SubContent>
              <DropdownMenu.Item onSelect={() => setLast("Exported PDF")}>PDF</DropdownMenu.Item>
              <DropdownMenu.Item onSelect={() => setLast("Exported PNG")}>PNG</DropdownMenu.Item>
            </DropdownMenu.SubContent>
          </DropdownMenu.Sub>
          <DropdownMenu.Item destructive onSelect={() => setLast("Moved to trash")}>
            Delete page
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>
      <p role="status" className="text-sm">
        Last action: {last} · grid {grid ? "on" : "off"} · {ink} ink
      </p>
    </div>
  );
}
