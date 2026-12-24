"use client";
import { Copy, FileText, Sun } from "lucide-react";
import { Command } from "../packages/ui/src/components/command";
import { Icon } from "../packages/ui/src/components/icon";
import { Kbd } from "../packages/ui/src/components/kbd";

export default function CommandExample() {
  return (
    <Command className="rounded-paper border-2 border-border shadow-dialog">
      <Command.Input placeholder="Type a command or search…" end={<Kbd>Esc</Kbd>} />
      <Command.List>
        <Command.Group heading="Components">
          <Command.Item keywords={["modal"]}>
            <Icon icon={FileText} />
            Dialog
          </Command.Item>
          <Command.Item keywords={["confirm"]}>
            <Icon icon={FileText} />
            Alert Dialog
          </Command.Item>
        </Command.Group>
        <Command.Separator />
        <Command.Group heading="Actions">
          <Command.Item keywords={["dark", "light"]}>
            <Icon icon={Sun} />
            Switch theme
            <Command.Shortcut>Ctrl J</Command.Shortcut>
          </Command.Item>
          <Command.Item>
            <Icon icon={Copy} />
            Copy install command
          </Command.Item>
        </Command.Group>
        <Command.Empty />
      </Command.List>
      <Command.Footer>
        <span>
          <Kbd>↑</Kbd> <Kbd>↓</Kbd> move
        </span>
        <span>
          <Kbd>↵</Kbd> open
        </span>
      </Command.Footer>
    </Command>
  );
}
