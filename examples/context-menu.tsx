"use client";
import { ContextMenu } from "../packages/ui/src/components/context-menu";

export default function ContextMenuExample() {
  return (
    <ContextMenu>
      <ContextMenu.Trigger className="grid min-h-40 place-items-center rounded-mini border-2 border-dashed border-muted-foreground p-6 text-muted-foreground">
        Right-click or long-press here
      </ContextMenu.Trigger>
      <ContextMenu.Content aria-label="Card actions" className="w-64">
        <ContextMenu.Item>
          Copy<ContextMenu.Shortcut>Ctrl C</ContextMenu.Shortcut>
        </ContextMenu.Item>
        <ContextMenu.Item>
          Rename<ContextMenu.Shortcut>F2</ContextMenu.Shortcut>
        </ContextMenu.Item>
        <ContextMenu.Sub>
          <ContextMenu.SubTrigger>Share</ContextMenu.SubTrigger>
          <ContextMenu.SubContent>
            <ContextMenu.Item>Copy link</ContextMenu.Item>
            <ContextMenu.Item>Email</ContextMenu.Item>
          </ContextMenu.SubContent>
        </ContextMenu.Sub>
        <ContextMenu.Item disabled>Move to team</ContextMenu.Item>
        <ContextMenu.Separator />
        <ContextMenu.Item destructive>
          Delete<ContextMenu.Shortcut>Del</ContextMenu.Shortcut>
        </ContextMenu.Item>
      </ContextMenu.Content>
    </ContextMenu>
  );
}
