"use client";
import { Drawer } from "../packages/ui/src/components/drawer";
import { Button } from "../packages/ui/src/components/button";
export default function Example() {
  return (
    <div className="flex flex-wrap gap-3">
      {(["sm", "md", "lg"] as const).map((size) => (
        <Drawer key={size}>
          <Drawer.Trigger asChild>
            <Button size={size}>Share ({size})</Button>
          </Drawer.Trigger>
          <Drawer.Content
            size={size}
            variant={size === "sm" ? "note" : "paper"}
          >
            <Drawer.Title>Share a note</Drawer.Title>
            <Drawer.Description>
              Swipe down on the handle or use Done to dismiss this sheet.
            </Drawer.Description>
            <Drawer.Close asChild>
              <Button>Done</Button>
            </Drawer.Close>
          </Drawer.Content>
        </Drawer>
      ))}
    </div>
  );
}
